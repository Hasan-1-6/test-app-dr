import { prisma } from "../lib/prisma.js";
export async function getProducts() {
    const products = await prisma.product.findMany({
        select: {
            id: true,
            name: true,
            stock: true,
            description: true,
            price: true,
            originalPrice: true,
            image: true,
            category: true,
            rating: true,
            reviewCount: true,
            bestseller: true,
            brand: true,
            categorySlug: true,
            searchKeywords: true,
        },
    });
    return products.map((product) => ({
        id: product.id,
        name: product.name,
        stock: product.stock,
        description: product.description,
        price: product.price,
        ...(product.originalPrice !== null
            ? { originalPrice: product.originalPrice }
            : {}),
        image: product.image,
        category: product.category,
        rating: product.rating,
        reviewCount: product.reviewCount,
        bestseller: product.bestseller,
        ...(product.brand !== null ? { brand: product.brand } : {}),
        ...(product.categorySlug !== null
            ? { categorySlug: product.categorySlug }
            : {}),
        ...(product.searchKeywords !== null
            ? { searchKeywords: product.searchKeywords }
            : {}),
    }));
}
