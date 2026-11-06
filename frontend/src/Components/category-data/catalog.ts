import { categoryConfigs } from "./data/categoryConfigs";
import type { CategoryConfig, Product as CategoryProduct } from "./types";
import type { Product } from "../../types/product";

export interface ShoporaCategory {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  brands: string[];
  priceMax: number;
  priceStep: number;
  freeDeliveryMin: number;
  subcategories: CategoryConfig["subcategories"];
  productCount: number;
  image: string;
}

const toShoporaProduct = (product: CategoryProduct, config: CategoryConfig): Product => {
  const subcategory = config.subcategories.find((item) => item.id === product.subcategoryId);
  const unitDescription = product.unit ? ` (${product.unit})` : "";

  return {
    id: `${config.slug}-${product.id}`,
    name: product.name,
    description: `${product.brand}${unitDescription}. A selected item from our ${config.name.toLowerCase()} collection.`,
    price: product.price,
    originalPrice: product.originalPrice,
    // Teammate's product-image paths point to files that were not included in the ZIP.
    // Use the supplied subcategory photography until real product images are provided.
    image: subcategory?.image ?? "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=80",
    category: config.name,
    rating: product.rating,
    reviewCount: product.reviews,
    stock: 25,
    bestseller: product.rating >= 4.6,
    brand: product.brand,
    unit: product.unit,
    subcategoryId: product.subcategoryId,
    categorySlug: config.slug,
    searchKeywords: product.query ?? "",
    freeDeliveryMin: config.freeDeliveryMin,
  };
};

export const shoporaCategories: ShoporaCategory[] = Object.values(categoryConfigs).map((config) => ({
  slug: config.slug,
  name: config.name,
  emoji: config.emoji,
  tagline: config.tagline,
  brands: config.brands,
  priceMax: config.priceMax,
  priceStep: config.priceStep,
  freeDeliveryMin: config.freeDeliveryMin,
  subcategories: config.subcategories,
  productCount: config.products.length,
  image: config.subcategories[0]?.image ?? "",
}));

export const categoryProducts: Product[] = Object.values(categoryConfigs).flatMap((config) =>
  config.products.map((product) => toShoporaProduct(product, config)),
);

export const getShoporaCategory = (slug: string | undefined): ShoporaCategory | undefined =>
  shoporaCategories.find((category) => category.slug === slug);

export const getCategoryProducts = (slug: string): Product[] =>
  categoryProducts.filter((product) => product.categorySlug === slug);
