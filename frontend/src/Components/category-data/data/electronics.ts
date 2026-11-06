import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

const rows: Row[] = [
  ["Samsung Galaxy M35 5G", "Samsung", "8GB/128GB", "mobiles", 17999, 24999, 4.3, 18420, "smartphone"],
  ["Samsung Galaxy S24 FE", "Samsung", "8GB/256GB", "mobiles", 49999, 65999, 4.5, 5120, "smartphone,mobile"],
  ["HP 15s Laptop Core i5", "HP", "16GB/512GB", "laptops", 52990, 68000, 4.2, 3120, "laptop"],
  ["HP Pavilion Ryzen 5", "HP", "16GB/512GB", "laptops", 58990, 74000, 4.3, 1860, "laptop,computer"],
  ["boAt Rockerz 450 Bluetooth Headphones", "boAt", "", "audio", 1299, 3990, 4.1, 112000, "headphones"],
  ["boAt Airdopes 141 Earbuds", "boAt", "", "audio", 1099, 4490, 4.2, 358000, "earbuds"],
  ["Sony WH-CH520 Wireless Headphones", "Sony", "", "audio", 3990, 5990, 4.4, 21240, "headphones"],
  ["Sony SRS-XB100 Bluetooth Speaker", "Sony", "", "audio", 4490, 5990, 4.5, 9210, "speaker"],
  ["Samsung Galaxy Watch FE", "Samsung", "", "wearables", 8999, 14999, 4.2, 2210, "smartwatch"],
  ["boAt Wave Call 2 Smartwatch", "boAt", "", "wearables", 1799, 6999, 4.0, 45120, "smartwatch"],
  ["Samsung Crystal 4K Smart TV", "Samsung", "43 inch", "televisions", 29990, 42900, 4.3, 15620, "television"],
  ["Sony Bravia 4K Google TV", "Sony", "55 inch", "televisions", 64990, 89900, 4.5, 3380, "television"],
  ["HP 220 Wireless Mouse", "HP", "", "accessories", 649, 999, 4.2, 7440, "computer,mouse"],
  ["boAt Energyshroom Power Bank", "boAt", "20000 mAh", "accessories", 1499, 2999, 4.3, 28400, "charger"],
];

export const electronicsConfig: CategoryConfig = {
  slug: "electronics",
  name: "Electronics",
  emoji: "💻",
  tagline: "Latest phones, laptops and audio, delivered fast. Free delivery above ₹999.",
  brands: ["Samsung", "boAt", "Sony", "HP"],
  subcategories: [
    sub("mobiles", "Mobiles", "📱", "smartphone", 901),
    sub("laptops", "Laptops", "💻", "laptop", 902),
    sub("audio", "Headphones & Speakers", "🎧", "headphones", 903),
    sub("wearables", "Smartwatches", "⌚", "smartwatch", 904),
    sub("televisions", "Televisions", "📺", "television", 905),
    sub("accessories", "Accessories", "🔌", "charger", 906),
  ],
  products: buildProducts(100, rows),
  priceMax: 100000,
  priceStep: 1000,
  freeDeliveryMin: 999,
};