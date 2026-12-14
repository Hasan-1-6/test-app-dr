import { sampleProducts } from "../frontend/src/Components/data/product";
import {
  categoryProducts,
  shoporaCategories,
} from "../frontend/src/Components/category-data/catalog";
import { prisma } from "./src/lib/prisma.js";

async function main() {
  for (const category of shoporaCategories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      create: {
        slug: category.slug,
        name: category.name,
        path: `/categories/${category.slug}`,
        tagline: category.tagline,
        image: category.image,
        brands: category.brands,
      },
      update: {
        name: category.name,
        path: `/categories/${category.slug}`,
        tagline: category.tagline,
        image: category.image,
        brands: category.brands,
      },
    });
  }

  const products = [...sampleProducts, ...categoryProducts];

  for (const product of products) {
    const data = {
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice ?? null,
      image: product.image,
      category: product.category,
      categorySlug: product.categorySlug ?? null,
      rating: product.rating,
      reviewCount: product.reviewCount,
      bestseller: product.bestseller ?? false,
      brand: product.brand ?? null,
      searchKeywords: product.searchKeywords ?? null,
      ...(product.categorySlug
        ? { categoryRef: { connect: { slug: product.categorySlug } } }
        : {}),
    };

    await prisma.product.upsert({
      where: { id: product.id },
      create: { id: product.id, stock: 30, ...data },
      update: data,
    });
  }

  console.log(`Seeded ${shoporaCategories.length} categories and ${products.length} products.`);
}

main()
  .catch((error: unknown) => {
    console.error("Catalog seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });