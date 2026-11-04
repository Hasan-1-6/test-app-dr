import type { Product, Subcategory } from "../types";
import { productImage } from "../lib/images";

// [name, brand, unit/variant, subcategoryId, price, originalPrice, rating, reviews, photoKeyword]
export type Row = [string, string, string, string, number, number, number, number, string];

/** Har product ka apna image: /images/products/<name-slug>.jpg. Na mile to `query` se real photo dhoondhi jaati hai. */
export const buildProducts = (baseId: number, rows: Row[]): Product[] =>
  rows.map(([name, brand, unit, subcategoryId, price, originalPrice, rating, reviews, keyword], i) => ({
    id: baseId + i + 1,
    name,
    brand,
    unit,
    subcategoryId,
    price,
    originalPrice,
    rating,
    reviews,
    image: productImage(name),
    query: keyword.split(",").join(" "),
  }));

const subcategoryPhotos = [
  "photo-1511707171634-5f897ff02aa9",
  "photo-1496181133206-80ce9b88a853",
  "photo-1505740420928-5e560c06d30e",
  "photo-1523275335684-37898b6baf30",
  "photo-1542291026-7eec264c27ff",
  "photo-1521572163474-6864f9cf17ab",
  "photo-1507473885765-e6ed057f782c",
  "photo-1600210492486-724fe5c67fb0",
  "photo-1556228720-195a672e8a03",
  "photo-1542291026-7eec264c27ff",
  "photo-1517836357463-d25dfeac3438",
  "photo-1566576912321-d58ddd7a6088",
  "photo-1542838132-92c53300491e",
  "photo-1550583724-b2692b85b150",
  "photo-1586201375761-83865001e31c",
  "photo-1602143407151-7111542de6e8",
];

export const sub = (id: string, name: string, emoji: string, keyword: string, lock: number): Subcategory => ({
  id,
  name,
  emoji,
  image: `https://images.unsplash.com/${subcategoryPhotos[(lock - 901) % subcategoryPhotos.length]}?auto=format&fit=crop&w=700&q=75`,
  query: keyword.split(",").join(" "),
});