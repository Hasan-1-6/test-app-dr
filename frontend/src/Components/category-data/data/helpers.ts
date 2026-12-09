import type { Product } from "../types";
import { productImage } from "../lib/images";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
export type Row = [string, string, number, number, number, number, string];

export const buildProducts = (baseId: number, rows: Row[]): Product[] =>
  rows.map(([name, brand, price, originalPrice, rating, reviews, keyword], i) => ({
    id: baseId + i + 1,
    name,
    brand,
    price,
    originalPrice,
    rating,
    reviews,
    image: productImage(name),
    query: keyword.split(",").join(" "),
  }));
