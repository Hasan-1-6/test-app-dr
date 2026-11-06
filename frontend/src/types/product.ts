
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  bestseller?: boolean;
  /** Optional catalog metadata used by category browsing and filtering. */
  brand?: string;
  unit?: string;
  subcategoryId?: string;
  categorySlug?: string;
  searchKeywords?: string;
  freeDeliveryMin?: number;
}

