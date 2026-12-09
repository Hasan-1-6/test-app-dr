import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Lakmé 9to5 Primer + Matte Lipstick", "Lakmé", 399, 650, 4.2, 18110, "lipstick"],
  ["Lakmé Eyeconic Kajal", "Lakmé", 199, 325, 4.4, 61220, "eye,makeup"],
  ["Maybelline Fit Me Foundation", "Maybelline", 549, 699, 4.3, 41200, "foundation,makeup"],
  ["Maybelline Sky High Mascara", "Maybelline", 699, 899, 4.4, 15400, "mascara"],
  ["Nivea Soft Moisturising Cream", "Nivea", 249, 340, 4.5, 32120, "face,cream"],
  ["Nivea Sun Lotion SPF 50", "Nivea", 499, 695, 4.3, 12250, "sunscreen"],
  ["Mamaearth Vitamin C Face Wash", "Mamaearth", 249, 349, 4.2, 52800, "facewash"],
  ["Mamaearth Onion Hair Oil", "Mamaearth", 349, 599, 4.1, 83100, "hair,oil"],
  ["Mamaearth Onion Shampoo", "Mamaearth", 299, 499, 4.2, 40020, "shampoo"],
  ["Nivea Men Deodorant Spray", "Nivea", 199, 310, 4.3, 22320, "deodorant"],
  ["Nivea Fresh Deo Roll-on", "Nivea", 129, 180, 4.2, 5100, "roll,on"],
  ["Nivea Nourishing Body Lotion", "Nivea", 349, 499, 4.5, 28100, "body,lotion"],
  ["Mamaearth Ubtan Body Wash", "Mamaearth", 299, 449, 4.2, 9100, "soap"],
  ["Nivea Men Face Wash", "Nivea", 249, 349, 4.3, 11200, "face,wash"],
  ["Nivea Men Shaving Foam", "Nivea", 189, 260, 4.2, 9600, "shaving,foam"],
];

export const beautyConfig: CategoryConfig = {
  slug: "beauty",
  name: "Beauty",
  tagline: "Makeup, skincare and grooming from trusted brands.",
  brands: ["Lakmé", "Maybelline", "Nivea", "Mamaearth"],
  products: buildProducts(500, rows),
};
