export interface Category {
  slug: string;
  name: string;
  path: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  query?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CategoryConfig {
  slug: string;
  name: string;
  tagline: string;
  brands: string[];
  products: Product[];
}

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "discount";
export type MinRating = 0 | 3 | 4;

/** Orders at or above this amount ship free. */
export const FREE_DELIVERY_MIN = 500;
