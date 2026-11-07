import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Prestige Svachh Pressure Cooker", "Prestige", 1899, 2800, 4.5, 22140, "pressure,cooker"],
  ["Prestige Omega Non-stick Tawa", "Prestige", 649, 1100, 4.3, 9120, "frying,pan"],
  ["Prestige Induction Cooktop", "Prestige", 2299, 3495, 4.4, 15620, "induction,cooktop"],
  ["Philips Air Fryer HD9200", "Philips", 6495, 9995, 4.4, 28110, "air,fryer"],
  ["Philips Mixer Grinder", "Philips", 3499, 5495, 4.3, 9440, "blender"],
  ["Philips Steam Iron", "Philips", 1599, 2495, 4.2, 12250, "iron,steam"],
  ["Milton Thermosteel Flask", "Milton", 799, 1250, 4.5, 48200, "thermos"],
  ["Milton Insulated Lunch Box Set", "Milton", 549, 899, 4.3, 11200, "lunchbox"],
  ["Milton Steel Water Bottle", "Milton", 349, 599, 4.2, 21300, "water,bottle"],
  ["Wakefit Orthopedic Mattress", "Wakefit", 11999, 17999, 4.4, 24600, "mattress"],
  ["Wakefit Memory Foam Pillow", "Wakefit", 899, 1799, 4.3, 8120, "pillow"],
  ["Wakefit Study Table", "Wakefit", 4999, 8999, 4.1, 3120, "desk"],
  ["Wakefit Bookshelf", "Wakefit", 5499, 9999, 4.2, 1410, "bookshelf"],
  ["Philips LED Table Lamp", "Philips", 1299, 1999, 4.3, 4510, "table,lamp"],
];

export const homeKitchenConfig: CategoryConfig = {
  slug: "home-kitchen",
  name: "Home & Kitchen",
  tagline: "Cookware, appliances and furniture for every room.",
  brands: ["Prestige", "Philips", "Milton", "Wakefit"],
  products: buildProducts(300, rows),
};
