import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Amul Taaza Toned Milk", "Amul", 56, 60, 4.5, 9120, "milk,bottle"],
  ["Mother Dairy Full Cream Milk", "Mother Dairy", 68, 72, 4.4, 5310, "milk,glass"],
  ["Amul Masti Dahi", "Amul", 38, 42, 4.5, 4120, "yogurt"],
  ["Amul Fresh Paneer", "Amul", 95, 110, 4.6, 7800, "paneer"],
  ["Britannia Brown Bread", "Britannia", 50, 55, 4.3, 6340, "bread"],
  ["Britannia Milk Bread", "Britannia", 42, 48, 4.2, 3990, "sliced,bread"],
  ["Farm Fresh Eggs", "Eggoz", 96, 120, 4.4, 2810, "eggs"],
  ["Fresh Potato", "Local Farm", 32, 40, 4.1, 1200, "potato"],
  ["Fresh Onion", "Local Farm", 38, 50, 4.0, 1850, "onion"],
  ["Fresh Tomato", "Local Farm", 34, 45, 4.1, 1420, "tomato"],
  ["Surf Excel Easy Wash", "Surf Excel", 125, 160, 4.4, 14200, "detergent,laundry"],
  ["Vim Dishwash Liquid", "Vim", 99, 125, 4.5, 8200, "dishwash,sponge"],
  ["Harpic Toilet Cleaner", "Harpic", 92, 115, 4.5, 11050, "cleaning,bottle"],
  ["Colgate Strong Teeth Paste", "Colgate", 98, 120, 4.5, 31200, "toothpaste"],
  ["Dettol Original Soap", "Dettol", 135, 165, 4.6, 19800, "soap,bar"],
  ["Dove Cream Beauty Bar", "Dove", 205, 255, 4.5, 9300, "dove,soap"],
];

export const dailyNeedConfig: CategoryConfig = {
  slug: "daily-need",
  name: "Daily Need",
  tagline: "Milk, bread, vegetables and household basics, every day.",
  brands: ["Amul", "Mother Dairy", "Britannia", "Surf Excel", "Colgate", "Dettol"],
  products: buildProducts(800, rows),
};
