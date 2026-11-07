import type { Product } from "../types";
import { productImage } from "../lib/images";

// [name, brand, price, originalPrice, rating, reviews]
type Row = [string, string, number, number, number, number];

const rows: Row[] = [
  ["Tata Basmati Rice", "Tata", 549, 799, 4.5, 1861],
  ["Aashirvaad Shudh Chakki Atta", "Aashirvaad", 465, 540, 4.6, 28410],
  ["Aashirvaad Multigrain Atta", "Aashirvaad", 310, 380, 4.4, 5230],
  ["Tata Sampann Toor Dal", "Tata", 169, 215, 3.4, 3120],
  ["Amul Butter", "Amul", 285, 295, 4.8, 18230],
  ["Amul Gold Milk", "Amul", 68, 70, 4.5, 6420],
  ["Amul Cheese Slices", "Amul", 130, 145, 4.6, 8740],
  ["Amul Pure Ghee Tin", "Amul", 3150, 3500, 4.7, 1620],
  ["Aashirvaad Svasti Cow Ghee", "Aashirvaad", 679, 780, 4.7, 4410],
  ["Fortune Dry Fruits Combo", "Fortune", 899, 1350, 3.7, 3937],
  ["Tata Soulfull Ragi Bites", "Tata", 145, 190, 3.8, 2210],
  ["Tata Tea Gold", "Tata", 539, 650, 4.6, 7240],
  ["Amul Kool Kesar Milk", "Amul", 25, 30, 4.2, 1980],
  ["Tata Soulfull Masala Oats", "Tata", 99, 135, 2.9, 2860],
  ["Fortune Sunflower Oil", "Fortune", 135, 175, 4.3, 21980],
  ["Fortune Rice Bran Oil", "Fortune", 749, 1050, 4.4, 5140],
  ["Tata Salt Iodised", "Tata", 28, 30, 4.7, 12040],
  ["Fortune Soya Chunks", "Fortune", 42, 55, 3.9, 3350],
];

export const groceryProducts: Product[] = rows.map(
  ([name, brand, price, originalPrice, rating, reviews], i) => ({
    id: i + 1,
    name,
    brand,
    price,
    originalPrice,
    rating,
    reviews,
    image: productImage(name),
    query: name.replace(brand, "").trim() || name,
  }),
);
