import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Samsung Galaxy M35 5G", "Samsung", 17999, 24999, 4.3, 18420, "smartphone"],
  ["Samsung Galaxy S24 FE", "Samsung", 49999, 65999, 4.5, 5120, "smartphone,mobile"],
  ["HP 15s Laptop Core i5", "HP", 52990, 68000, 4.2, 3120, "laptop"],
  ["HP Pavilion Ryzen 5", "HP", 58990, 74000, 4.3, 1860, "laptop,computer"],
  ["boAt Rockerz 450 Bluetooth Headphones", "boAt", 1299, 3990, 4.1, 112000, "headphones"],
  ["boAt Airdopes 141 Earbuds", "boAt", 1099, 4490, 4.2, 358000, "earbuds"],
  ["Sony WH-CH520 Wireless Headphones", "Sony", 3990, 5990, 4.4, 21240, "headphones"],
  ["Sony SRS-XB100 Bluetooth Speaker", "Sony", 4490, 5990, 4.5, 9210, "speaker"],
  ["Samsung Galaxy Watch FE", "Samsung", 8999, 14999, 4.2, 2210, "smartwatch"],
  ["boAt Wave Call 2 Smartwatch", "boAt", 1799, 6999, 4.0, 45120, "smartwatch"],
  ["Samsung Crystal 4K Smart TV", "Samsung", 29990, 42900, 4.3, 15620, "television"],
  ["Sony Bravia 4K Google TV", "Sony", 64990, 89900, 4.5, 3380, "television"],
  ["HP 220 Wireless Mouse", "HP", 649, 999, 4.2, 7440, "computer,mouse"],
  ["boAt Energyshroom Power Bank", "boAt", 1499, 2999, 4.3, 28400, "charger"],
];

export const electronicsConfig: CategoryConfig = {
  slug: "electronics",
  name: "Electronics",
  tagline: "Latest phones, laptops and audio, delivered fast.",
  brands: ["Samsung", "boAt", "Sony", "HP"],
  products: buildProducts(100, rows),
};
