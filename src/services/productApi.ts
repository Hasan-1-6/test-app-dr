
import { sampleProducts } from "../Components/data/product";
import type { Product } from "../types/product";
import { categoryProducts } from "../Components/category-data/catalog";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api"
).replace(/\/$/, "");

const USE_MOCK_PRODUCTS =
  import.meta.env.VITE_USE_MOCK_PRODUCTS !== "false";

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  if (USE_MOCK_PRODUCTS) {
    return [...sampleProducts, ...categoryProducts];
  }

  const response = await fetch(`${API_BASE_URL}/products`, { signal });

  if (!response.ok) {
    throw new Error(`Unable to load products (${response.status})`);
  }

  const data: unknown = await response.json();
  const products = getProductList(data);

  if (!products || !products.every(isProduct)) {
    throw new Error("The products API returned invalid product data.");
  }

  return products;
}

function getProductList(data: unknown): unknown[] | null {
  if (Array.isArray(data)) return data;

  if (
    data &&
    typeof data === "object" &&
    "products" in data &&
    Array.isArray(data.products)
  ) {
    return data.products;
  }

  return null;
}

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== "object") return false;

  const product = value as Record<string, unknown>;
  return (
    typeof product.id === "string" &&
    typeof product.name === "string" &&
    typeof product.description === "string" &&
    typeof product.price === "number" &&
    (product.originalPrice === undefined ||
      typeof product.originalPrice === "number") &&
    typeof product.image === "string" &&
    typeof product.category === "string" &&
    typeof product.rating === "number" &&
    typeof product.reviewCount === "number" &&
    typeof product.stock === "number" &&
    (product.bestseller === undefined ||
      typeof product.bestseller === "boolean") &&
    (product.brand === undefined || typeof product.brand === "string") &&
    (product.unit === undefined || typeof product.unit === "string") &&
    (product.subcategoryId === undefined || typeof product.subcategoryId === "string") &&
    (product.categorySlug === undefined || typeof product.categorySlug === "string") &&
    (product.searchKeywords === undefined || typeof product.searchKeywords === "string") &&
    (product.freeDeliveryMin === undefined || typeof product.freeDeliveryMin === "number")
  );
}
