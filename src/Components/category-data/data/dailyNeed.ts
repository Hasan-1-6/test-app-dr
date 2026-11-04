import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, unit, subcategoryId, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Amul Taaza Toned Milk", "Amul", "1 L", "milk-dairy", 56, 60, 4.5, 9120, "milk,bottle"],
  ["Mother Dairy Full Cream Milk", "Mother Dairy", "1 L", "milk-dairy", 68, 72, 4.4, 5310, "milk,glass"],
  ["Amul Masti Dahi", "Amul", "400 g", "milk-dairy", 38, 42, 4.5, 4120, "yogurt"],
  ["Amul Fresh Paneer", "Amul", "200 g", "milk-dairy", 95, 110, 4.6, 7800, "paneer"],
  ["Britannia Brown Bread", "Britannia", "400 g", "bread-eggs", 50, 55, 4.3, 6340, "bread"],
  ["Britannia Milk Bread", "Britannia", "350 g", "bread-eggs", 42, 48, 4.2, 3990, "sliced,bread"],
  ["Farm Fresh Eggs", "Eggoz", "12 pcs", "bread-eggs", 96, 120, 4.4, 2810, "eggs"],
  ["Fresh Potato", "Local Farm", "1 kg", "vegetables", 32, 40, 4.1, 1200, "potato"],
  ["Fresh Onion", "Local Farm", "1 kg", "vegetables", 38, 50, 4.0, 1850, "onion"],
  ["Fresh Tomato", "Local Farm", "1 kg", "vegetables", 34, 45, 4.1, 1420, "tomato"],
  ["Surf Excel Easy Wash", "Surf Excel", "1 kg", "household", 125, 160, 4.4, 14200, "detergent,laundry"],
  ["Vim Dishwash Liquid", "Vim", "500 ml", "household", 99, 125, 4.5, 8200, "dishwash,sponge"],
  ["Harpic Toilet Cleaner", "Harpic", "500 ml", "household", 92, 115, 4.5, 11050, "cleaning,bottle"],
  ["Colgate Strong Teeth Paste", "Colgate", "200 g", "personal-hygiene", 98, 120, 4.5, 31200, "toothpaste"],
  ["Dettol Original Soap", "Dettol", "125 g x 3", "personal-hygiene", 135, 165, 4.6, 19800, "soap,bar"],
  ["Dove Cream Beauty Bar", "Dove", "100 g x 3", "personal-hygiene", 205, 255, 4.5, 9300, "dove,soap"],
];

export const dailyNeedConfig: CategoryConfig = {
  slug: "daily-need",
  name: "Daily Need",
  emoji: "🧺",
  tagline: "Milk, bread, vegetables and household basics, every day. Free delivery above ₹299.",
  brands: ["Amul", "Mother Dairy", "Britannia", "Surf Excel", "Colgate", "Dettol"],
  subcategories: [
    sub("milk-dairy", "Milk & Dairy", "🥛", "milk,dairy", 981),
    sub("bread-eggs", "Bread & Eggs", "🍞", "bread,eggs", 982),
    sub("vegetables", "Vegetables", "🥔", "vegetables", 983),
    sub("household", "Household Essentials", "🧽", "cleaning,supplies", 984),
    sub("personal-hygiene", "Personal Hygiene", "🧼", "soap,toothpaste", 985),
  ],
  products: buildProducts(800, rows),
  priceMax: 300,
  priceStep: 5,
  freeDeliveryMin: 299,
};