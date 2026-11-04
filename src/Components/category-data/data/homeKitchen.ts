import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

const rows: Row[] = [
  ["Prestige Svachh Pressure Cooker", "Prestige", "5 L", "cookware", 1899, 2800, 4.5, 22140, "pressure,cooker"],
  ["Prestige Omega Non-stick Tawa", "Prestige", "28 cm", "cookware", 649, 1100, 4.3, 9120, "frying,pan"],
  ["Prestige Induction Cooktop", "Prestige", "1200 W", "appliances", 2299, 3495, 4.4, 15620, "induction,cooktop"],
  ["Philips Air Fryer HD9200", "Philips", "4.1 L", "appliances", 6495, 9995, 4.4, 28110, "air,fryer"],
  ["Philips Mixer Grinder", "Philips", "750 W", "appliances", 3499, 5495, 4.3, 9440, "blender"],
  ["Philips Steam Iron", "Philips", "2000 W", "appliances", 1599, 2495, 4.2, 12250, "iron,steam"],
  ["Milton Thermosteel Flask", "Milton", "1 L", "storage", 799, 1250, 4.5, 48200, "thermos"],
  ["Milton Insulated Lunch Box Set", "Milton", "3 containers", "storage", 549, 899, 4.3, 11200, "lunchbox"],
  ["Milton Steel Water Bottle", "Milton", "1 L", "storage", 349, 599, 4.2, 21300, "water,bottle"],
  ["Wakefit Orthopedic Mattress", "Wakefit", "Queen", "bedding", 11999, 17999, 4.4, 24600, "mattress"],
  ["Wakefit Memory Foam Pillow", "Wakefit", "Pack of 1", "bedding", 899, 1799, 4.3, 8120, "pillow"],
  ["Wakefit Study Table", "Wakefit", "", "furniture", 4999, 8999, 4.1, 3120, "desk"],
  ["Wakefit Bookshelf", "Wakefit", "5 shelves", "furniture", 5499, 9999, 4.2, 1410, "bookshelf"],
  ["Philips LED Table Lamp", "Philips", "", "decor", 1299, 1999, 4.3, 4510, "table,lamp"],
];

export const homeKitchenConfig: CategoryConfig = {
  slug: "home-kitchen",
  name: "Home & Kitchen",
  emoji: "🍳",
  tagline: "Cookware, appliances and furniture for every room. Free delivery above ₹999.",
  brands: ["Prestige", "Philips", "Milton", "Wakefit"],
  subcategories: [
    sub("cookware", "Cookware", "🍳", "pressure,cooker", 921),
    sub("appliances", "Appliances", "🔌", "blender", 922),
    sub("storage", "Bottles & Storage", "🧴", "thermos", 923),
    sub("bedding", "Mattress & Bedding", "🛏️", "mattress", 924),
    sub("furniture", "Furniture", "🪑", "desk", 925),
    sub("decor", "Lighting & Decor", "💡", "table,lamp", 926),
  ],
  products: buildProducts(300, rows),
  priceMax: 20000,
  priceStep: 500,
  freeDeliveryMin: 999,
};