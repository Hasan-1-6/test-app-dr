
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import Header from "./Header";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import type { CartItem } from "../App";

interface CartPageProps {
    cart: CartItem[];
    cartCount: number;
    onUpdateQuantity: (productId: string, quantity: number) => void;
    onRemove: (productId: string) => void;
}

export default function CartPage({
    cart,
    cartCount,
    onUpdateQuantity,
    onRemove,
}: CartPageProps) {
    const subtotal = cart.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
    );

    const formatPrice = (price: number) =>
        `₹${price.toLocaleString("en-IN")}`;

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
            <Header cartCount={cartCount} />

            <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
                    Your selection
                </p>
                <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                    Shopping Cart
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
                </p>

                {cart.length === 0 ? (
                    <div className="py-20 text-center">
                        <ShoppingBag size={44} className="mx-auto text-slate-400" />
                        <h2 className="mt-5 text-xl font-semibold">
                            Your cart is empty
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Find something you'll love in our collection.
                        </p>
                        <Link
                            to="/products"
                            className="mt-6 inline-flex rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            Explore products
                        </Link>
                    </div>
                ) : (
                    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
                        <div className="space-y-4">
                            {cart.map(({ product, quantity }) => (
                                <article
                                    key={product.id}
                                    className="flex gap-4 rounded-2xl border border-[#E8E5DE] bg-white p-4 sm:gap-6"
                                >
                                    <Link
                                        to={`/products/${product.id}`}
                                        className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F1F0EC] sm:h-36 sm:w-36"
                                    >
                                        <FallbackImage
                                            src={product.image}
                                            alt={product.name}
                                            fallbackLabel="Product image coming soon"
                                            fallbackIcon="🛍️"
                                            className="h-full w-full"
                                            imageClassName="h-full w-full object-cover"
                                        />
                                    </Link>

                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <p className="text-xs uppercase tracking-wide text-slate-500">
                                            {product.category}
                                        </p>
                                        <Link
                                            to={`/products/${product.id}`}
                                            className="mt-1 font-semibold hover:text-indigo-700"
                                        >
                                            {product.name}
                                        </Link>
                                        <p className="mt-2 font-bold">
                                            {formatPrice(product.price)}
                                        </p>

                                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                                            <div className="flex items-center rounded-full border border-[#D8D4CB]">
                                                <button
                                                    type="button"
                                                    aria-label={`Decrease ${product.name} quantity`}
                                                    disabled={quantity <= 1}
                                                    onClick={() =>
                                                        onUpdateQuantity(product.id, quantity - 1)
                                                    }
                                                    className="rounded-l-full p-2 disabled:opacity-40"
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="min-w-8 text-center text-sm">
                                                    {quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    aria-label={`Increase ${product.name} quantity`}
                                                    disabled={quantity >= product.stock}
                                                    onClick={() =>
                                                        onUpdateQuantity(product.id, quantity + 1)
                                                    }
                                                    className="rounded-r-full p-2 disabled:opacity-40"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => onRemove(product.id)}
                                                className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-800"
                                            >
                                                <Trash2 size={14} />
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <aside className="h-fit rounded-2xl border border-[#E8E5DE] bg-white p-6">
                            <h2 className="text-lg font-semibold">Order summary</h2>
                            <div className="mt-5 flex justify-between text-sm">
                                <span className="text-slate-500">Subtotal</span>
                                <span>{formatPrice(subtotal)}</span>
                            </div>
                            <div className="mt-3 flex justify-between text-sm">
                                <span className="text-slate-500">Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div className="mt-5 border-t border-[#E8E5DE] pt-5">
                                <div className="flex justify-between font-semibold">
                                    <span>Total</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                <p className="mt-2 text-xs text-slate-500">
                                    Shipping and applicable taxes are not included.
                                </p>
                            </div>

                            <Link
                                to="/checkout"
                                className="block w-full rounded-xl bg-indigo-600 px-5 py-3 text-center font-bold text-white transition hover:bg-indigo-700"
                            >
                                Proceed to Checkout
                            </Link>

                            <Link
                                to="/products"
                                className="mt-4 block text-center text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                            >
                                Continue shopping
                            </Link>
                        </aside>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
