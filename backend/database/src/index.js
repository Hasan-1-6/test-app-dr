import "dotenv/config";
import express from "express";
import { prisma } from "../database/prisma.js";
const app = express();
app.use(express.json());
app.get("/api/products", async (_req, res) => {
    try {
        const products = await prisma.product.findMany({
            select: {
                id: true,
                name: true,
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
        res.json(products.map((product) => ({
            id: product.id,
            name: product.name,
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
        })));
    }
    catch (error) {
        console.error("Could not load products:", error);
        res.status(500).json({ error: "Unable to load products" });
    }
});
app.get("/api/health", async (_req, res) => {
    try {
        await prisma.$queryRaw `SELECT 1`;
        res.json({ status: "ok", database: "connected" });
    }
    catch (error) {
        console.error("Database health check failed:", error);
        res.status(503).json({ status: "error", database: "unavailable" });
    }
});
const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
    console.log(`API server listening on port ${port}`);
});
