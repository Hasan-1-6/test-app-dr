import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

const rows: Row[] = [
  ["Levi's 511 Slim Fit Jeans", "Levi's", "Men", "mens", 2399, 3999, 4.3, 8210, "jeans"],
  ["Allen Solly Formal Shirt", "Allen Solly", "Men", "mens", 1199, 1999, 4.2, 5120, "shirt"],
  ["Puma Round Neck T-Shirt", "Puma", "Men", "mens", 799, 1499, 4.1, 12040, "tshirt"],
  ["Biba Cotton Kurta Set", "Biba", "Women", "womens", 1599, 2999, 4.4, 3210, "kurta"],
  ["Allen Solly Casual Top", "Allen Solly", "Women", "womens", 899, 1499, 4.0, 2210, "fashion,clothing"],
  ["Biba Anarkali Kurta", "Biba", "Women", "womens", 2199, 3999, 4.5, 1420, "ethnic,dress"],
  ["Puma Softride Running Shoes", "Puma", "Men", "footwear", 2499, 4999, 4.3, 9040, "running,shoes"],
  ["Levi's Canvas Sneakers", "Levi's", "Unisex", "footwear", 1999, 3499, 4.1, 2120, "sneakers"],
  ["Puma Phase Backpack", "Puma", "22 L", "bags", 1199, 2299, 4.4, 6540, "backpack"],
  ["Levi's Leather Wallet", "Levi's", "Men", "bags", 899, 1499, 4.3, 4410, "wallet"],
  ["Allen Solly Analog Watch", "Allen Solly", "Men", "watches", 1799, 2999, 4.0, 1020, "wristwatch"],
  ["Puma Sports Digital Watch", "Puma", "Unisex", "watches", 2299, 3999, 4.1, 880, "watch"],
  ["Biba Girls Cotton Frock", "Biba", "Kids", "kids", 999, 1799, 4.4, 1320, "frock"],
  ["Puma Kids T-Shirt Set", "Puma", "Pack of 2", "kids", 699, 1299, 4.2, 910, "tshirt,kids"],
];

export const fashionConfig: CategoryConfig = {
  slug: "fashion",
  name: "Fashion",
  emoji: "👗",
  tagline: "Everyday style for men, women and kids. Free delivery above ₹999.",
  brands: ["Levi's", "Puma", "Allen Solly", "Biba"],
  subcategories: [
    sub("mens", "Men's Clothing", "👔", "menswear", 911),
    sub("womens", "Women's Clothing", "👗", "kurta", 912),
    sub("footwear", "Footwear", "👟", "shoes", 913),
    sub("bags", "Bags & Wallets", "🎒", "handbag", 914),
    sub("watches", "Watches", "⌚", "wristwatch", 915),
    sub("kids", "Kids' Wear", "🧒", "frock", 916),
  ],
  products: buildProducts(200, rows),
  priceMax: 5000,
  priceStep: 100,
  freeDeliveryMin: 999,
};