import { categoryConfigs } from "./data/categoryConfigs";
import type { CategoryConfig, Product as CategoryProduct } from "./types";
import type { Product } from "../../types/product";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=80";

export interface ShoporaCategory {
  slug: string;
  name: string;
  tagline: string;
  brands: string[];
  productCount: number;
  image: string;
}

const toShoporaProduct = (product: CategoryProduct, config: CategoryConfig): Product => ({
  id: `${config.slug}-${product.id}`,
  name: product.name,
  stock: 25,
  description: `${product.brand}. A selected item from our ${config.name.toLowerCase()} collection.`,
  price: product.price,
  originalPrice: product.originalPrice,
  image: product.image || FALLBACK_IMAGE,
  category: config.name,
  rating: product.rating,
  reviewCount: product.reviews,
  bestseller: product.rating >= 4.6,
  brand: product.brand,
  categorySlug: config.slug,
  searchKeywords: product.query ?? "",
});

export const shoporaCategories: ShoporaCategory[] = Object.values(categoryConfigs).map((config) => ({
  slug: config.slug,
  name: config.name,
  tagline: config.tagline,
  brands: config.brands,
  productCount: config.products.length,
  image: config.products[0]?.image || FALLBACK_IMAGE,
}));

export const categoryProducts: Product[] = Object.values(categoryConfigs).flatMap((config) =>
  config.products.map((product) => toShoporaProduct(product, config)),
);

export const getShoporaCategory = (slug: string | undefined): ShoporaCategory | undefined =>
  shoporaCategories.find((category) => category.slug === slug);

export const getCategoryProducts = (slug: string): Product[] =>
  categoryProducts.filter((product) => product.categorySlug === slug);
