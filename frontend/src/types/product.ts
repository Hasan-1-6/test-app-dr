
export interface Product {
  id: string;
  name: string;
  stock: number;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  bestseller?: boolean;
  /** Optional catalog metadata used by category browsing and filtering. */
  brand?: string;
  categorySlug?: string;
  searchKeywords?: string;
}
