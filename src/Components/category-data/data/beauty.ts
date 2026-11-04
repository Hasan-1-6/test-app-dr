import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

const rows: Row[] = [
  ["Lakmé 9to5 Primer + Matte Lipstick", "Lakmé", "", "makeup", 399, 650, 4.2, 18110, "lipstick"],
  ["Lakmé Eyeconic Kajal", "Lakmé", "", "makeup", 199, 325, 4.4, 61220, "eye,makeup"],
  ["Maybelline Fit Me Foundation", "Maybelline", "30 ml", "makeup", 549, 699, 4.3, 41200, "foundation,makeup"],
  ["Maybelline Sky High Mascara", "Maybelline", "", "makeup", 699, 899, 4.4, 15400, "mascara"],
  ["Nivea Soft Moisturising Cream", "Nivea", "200 ml", "skincare", 249, 340, 4.5, 32120, "face,cream"],
  ["Nivea Sun Lotion SPF 50", "Nivea", "75 ml", "skincare", 499, 695, 4.3, 12250, "sunscreen"],
  ["Mamaearth Vitamin C Face Wash", "Mamaearth", "100 ml", "skincare", 249, 349, 4.2, 52800, "facewash"],
  ["Mamaearth Onion Hair Oil", "Mamaearth", "250 ml", "haircare", 349, 599, 4.1, 83100, "hair,oil"],
  ["Mamaearth Onion Shampoo", "Mamaearth", "250 ml", "haircare", 299, 499, 4.2, 40020, "shampoo"],
  ["Nivea Men Deodorant Spray", "Nivea", "150 ml", "fragrance", 199, 310, 4.3, 22320, "deodorant"],
  ["Nivea Fresh Deo Roll-on", "Nivea", "50 ml", "fragrance", 129, 180, 4.2, 5100, "roll,on"],
  ["Nivea Nourishing Body Lotion", "Nivea", "400 ml", "bath-body", 349, 499, 4.5, 28100, "body,lotion"],
  ["Mamaearth Ubtan Body Wash", "Mamaearth", "300 ml", "bath-body", 299, 449, 4.2, 9100, "soap"],
  ["Nivea Men Face Wash", "Nivea", "100 g", "grooming", 249, 349, 4.3, 11200, "face,wash"],
  ["Nivea Men Shaving Foam", "Nivea", "200 ml", "grooming", 189, 260, 4.2, 9600, "shaving,foam"],
];

export const beautyConfig: CategoryConfig = {
  slug: "beauty",
  name: "Beauty",
  emoji: "💄",
  tagline: "Makeup, skincare and grooming from trusted brands. Free delivery above ₹499.",
  brands: ["Lakmé", "Maybelline", "Nivea", "Mamaearth"],
  subcategories: [
    sub("makeup", "Makeup", "💄", "lipstick", 941),
    sub("skincare", "Skincare", "🧴", "face,cream", 942),
    sub("haircare", "Haircare", "💇", "shampoo", 943),
    sub("fragrance", "Deodorants", "🌸", "deodorant", 944),
    sub("bath-body", "Bath & Body", "🛁", "body,lotion", 945),
    sub("grooming", "Men's Grooming", "🪒", "shaving,foam", 946),
  ],
  products: buildProducts(500, rows),
  priceMax: 1000,
  priceStep: 50,
  freeDeliveryMin: 499,
};