import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Levi's 511 Slim Fit Jeans", "Levi's", 2399, 3999, 4.3, 8210, "jeans"],
  ["Allen Solly Formal Shirt", "Allen Solly", 1199, 1999, 4.2, 5120, "shirt"],
  ["Puma Round Neck T-Shirt", "Puma", 799, 1499, 4.1, 12040, "tshirt"],
  ["Biba Cotton Kurta Set", "Biba", 1599, 2999, 4.4, 3210, "kurta"],
  ["Allen Solly Casual Top", "Allen Solly", 899, 1499, 4.0, 2210, "fashion,clothing"],
  ["Biba Anarkali Kurta", "Biba", 2199, 3999, 4.5, 1420, "ethnic,dress"],
  ["Puma Softride Running Shoes", "Puma", 2499, 4999, 4.3, 9040, "running,shoes"],
  ["Levi's Canvas Sneakers", "Levi's", 1999, 3499, 4.1, 2120, "sneakers"],
  ["Puma Phase Backpack", "Puma", 1199, 2299, 4.4, 6540, "backpack"],
  ["Levi's Leather Wallet", "Levi's", 899, 1499, 4.3, 4410, "wallet"],
  ["Allen Solly Analog Watch", "Allen Solly", 1799, 2999, 4.0, 1020, "wristwatch"],
  ["Puma Sports Digital Watch", "Puma", 2299, 3999, 4.1, 880, "watch"],
  ["Biba Girls Cotton Frock", "Biba", 999, 1799, 4.4, 1320, "frock"],
  ["Puma Kids T-Shirt Set", "Puma", 699, 1299, 4.2, 910, "tshirt,kids"],
];

export const fashionConfig: CategoryConfig = {
  slug: "fashion",
  name: "Fashion",
  tagline: "Everyday style for men, women and kids.",
  brands: ["Levi's", "Puma", "Allen Solly", "Biba"],
  products: buildProducts(200, rows),
};
