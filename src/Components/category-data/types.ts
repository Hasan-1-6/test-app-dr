export interface Category {
  slug: string;
  name: string;
  path: string;
}

export interface Subcategory {
  id: string;
  name: string;
  image: string;
  query?: string;
  emoji: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  unit: string;
  subcategoryId: string;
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
  emoji: string;
  tagline: string;
  brands: string[];
  subcategories: Subcategory[];
  products: Product[];
  priceMax: number;
  priceStep: number;
  freeDeliveryMin: number;
}

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "discount";
export type MinRating = 0 | 3 | 4;