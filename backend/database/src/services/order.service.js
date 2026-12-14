import { createHash, randomBytes } from "node:crypto";
import { prisma } from "../lib/prisma.js";
const FREE_DELIVERY_THRESHOLD_CENTS = 50_000;
const STANDARD_SHIPPING_CENTS = 7_900;
export class OrderServiceError extends Error {
    statusCode;
    constructor(message, statusCode = 400) {
        super(message);
        this.name = "OrderServiceError";
        this.statusCode = statusCode;
    }
}
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function requiredText(value, field, maxLength) {
    if (typeof value !== "string") {
        throw new OrderServiceError(`${field} is required.`);
    }
    const text = value.trim();
    if (!text || text.length > maxLength) {
        throw new OrderServiceError(`${field} must be between 1 and ${maxLength} characters.`);
    }
    return text;
}
function validateInput(input) {
    if (!isRecord(input)) {
        throw new OrderServiceError("The request body must be an object.");
    }
    const fullName = requiredText(input.fullName, "Full name", 200);
    const email = requiredText(input.email, "Email", 254);
    const phone = requiredText(input.phone, "Phone", 10);
    const address = requiredText(input.address, "Address", 500);
    const city = requiredText(input.city, "City", 100);
    const state = requiredText(input.state, "State", 100);
    const pincode = requiredText(input.pincode, "PIN code", 6);
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        throw new OrderServiceError("Enter a valid email address.");
    }
    if (!/^\d{10}$/.test(phone)) {
        throw new OrderServiceError("Phone must be a 10-digit mobile number.");
    }
    if (!/^\d{6}$/.test(pincode)) {
        throw new OrderServiceError("PIN code must contain 6 digits.");
    }
    if (!Array.isArray(input.items) || input.items.length === 0) {
        throw new OrderServiceError("At least one order item is required.");
    }
    const quantities = new Map();
    for (const item of input.items) {
        if (!isRecord(item)) {
            throw new OrderServiceError("Each order item must be an object.");
        }
        const productId = requiredText(item.productId, "Product ID", 200);
        const quantity = item.quantity;
        if (typeof quantity !== "number" || !Number.isSafeInteger(quantity) || quantity <= 0) {
            throw new OrderServiceError("Each item quantity must be a positive whole number.");
        }
        const combinedQuantity = (quantities.get(productId) ?? 0) + quantity;
        if (!Number.isSafeInteger(combinedQuantity)) {
            throw new OrderServiceError("The requested quantity is too large.");
        }
        quantities.set(productId, combinedQuantity);
    }
    return {
        fullName,
        email,
        phone,
        address,
        city,
        state,
        pincode,
        items: [...quantities].map(([productId, quantity]) => ({ productId, quantity })),
    };
}
export async function createGuestOrder(input) {
    const orderInput = validateInput(input);
    // Process products in a consistent order to reduce transaction deadlocks.
    const items = [...orderInput.items].sort((a, b) => a.productId.localeCompare(b.productId));
    // Return the token once; only its hash is stored in the database.
    const trackingToken = randomBytes(32).toString("hex");
    const trackingTokenHash = createHash("sha256")
        .update(trackingToken)
        .digest("hex");
    const order = await prisma.$transaction(async (tx) => {
        const products = await tx.product.findMany({
            where: { id: { in: items.map((item) => item.productId) } },
            select: {
                id: true,
                name: true,
                price: true,
                image: true,
                stock: true,
            },
        });
        const productsById = new Map(products.map((product) => [product.id, product]));
        const missingProduct = items.find((item) => !productsById.has(item.productId));
        if (missingProduct) {
            throw new OrderServiceError(`Product "${missingProduct.productId}" is unavailable.`);
        }
        for (const { productId, quantity } of items) {
            const product = productsById.get(productId);
            if (!product) {
                throw new Error("Validated product was not found.");
            }
            if (product.stock < quantity) {
                throw new OrderServiceError(`Not enough stock for "${product.name}". Available: ${product.stock}.`, 409);
            }
        }
        let subtotalCents = 0;
        const orderItems = items.map(({ productId, quantity }) => {
            const product = productsById.get(productId);
            if (!product) {
                throw new Error("Validated product was not found.");
            }
            if (!Number.isFinite(product.price) || product.price < 0) {
                throw new Error(`Product "${productId}" has an invalid database price.`);
            }
            const priceCents = Math.round(product.price * 100);
            const lineTotalCents = priceCents * quantity;
            if (!Number.isSafeInteger(lineTotalCents)) {
                throw new OrderServiceError("The order total is too large.");
            }
            subtotalCents += lineTotalCents;
            if (!Number.isSafeInteger(subtotalCents)) {
                throw new OrderServiceError("The order total is too large.");
            }
            return {
                productId,
                name: product.name,
                price: priceCents / 100,
                quantity,
                imageUrl: product.image,
            };
        });
        // The conditional update protects against stock being taken by another order.
        for (const { productId, quantity } of items) {
            const result = await tx.product.updateMany({
                where: {
                    id: productId,
                    stock: { gte: quantity },
                },
                data: {
                    stock: { decrement: quantity },
                },
            });
            if (result.count !== 1) {
                throw new OrderServiceError("Stock changed while placing the order. Please try again.", 409);
            }
        }
        const shippingCents = subtotalCents >= FREE_DELIVERY_THRESHOLD_CENTS
            ? 0
            : STANDARD_SHIPPING_CENTS;
        return tx.order.create({
            data: {
                fullName: orderInput.fullName,
                email: orderInput.email,
                phone: orderInput.phone,
                address: orderInput.address,
                city: orderInput.city,
                state: orderInput.state,
                pincode: orderInput.pincode,
                paymentMethod: "COD",
                status: "PENDING",
                subtotal: subtotalCents / 100,
                shipping: shippingCents / 100,
                total: (subtotalCents + shippingCents) / 100,
                trackingTokenHash,
                items: { create: orderItems },
            },
            select: {
                id: true,
                status: true,
                subtotal: true,
                shipping: true,
                total: true,
                createdAt: true,
            },
        });
    }, { maxWait: 10_000 });
    return { order, trackingToken };
}
export async function getGuestOrderByTrackingToken(trackingToken) {
    const trackingTokenHash = createHash("sha256")
        .update(trackingToken)
        .digest("hex");
    const order = await prisma.order.findUnique({
        where: { trackingTokenHash },
        select: {
            id: true,
            status: true,
            subtotal: true,
            shipping: true,
            total: true,
            createdAt: true,
            items: {
                select: {
                    name: true,
                    price: true,
                    quantity: true,
                    imageUrl: true,
                },
            },
        },
    });
    if (!order) {
        throw new OrderServiceError("Order not found.", 404);
    }
    // Keep guest contact and delivery details private in tracking responses.
    return order;
}
