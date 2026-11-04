import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

const rows: Row[] = [
  ["Yonex Muscle Power 29 Badminton Racquet", "Yonex", "", "badminton", 1099, 1750, 4.3, 8120, "badminton"],
  ["Yonex Mavis 350 Nylon Shuttlecocks", "Yonex", "Pack of 6", "badminton", 749, 899, 4.4, 15210, "shuttlecock"],
  ["Yonex GR 303 Badminton Racquet", "Yonex", "Pair", "badminton", 649, 899, 4.2, 9120, "badminton,racket"],
  ["Nivia Pro Football", "Nivia", "Size 5", "football", 599, 999, 4.3, 11200, "football"],
  ["Nivia Storm Football Shoes", "Nivia", "", "football", 1299, 2199, 4.1, 2320, "football,boots"],
  ["Cosco Kashmir Willow Cricket Bat", "Cosco", "Size 6", "cricket", 699, 1200, 4.2, 5120, "cricket,bat"],
  ["Cosco Cricket Tennis Balls", "Cosco", "Pack of 6", "cricket", 249, 400, 4.1, 3120, "cricket,ball"],
  ["Boldfit Yoga Mat", "Boldfit", "6 mm", "yoga", 499, 1999, 4.3, 42100, "yoga,mat"],
  ["Boldfit Resistance Bands Set", "Boldfit", "Set of 5", "yoga", 399, 999, 4.2, 12220, "resistance,band"],
  ["Boldfit Foam Roller", "Boldfit", "45 cm", "yoga", 599, 1499, 4.3, 4120, "foam,roller"],
  ["Boldfit Adjustable Dumbbell Set", "Boldfit", "20 kg", "gym", 2499, 4999, 4.2, 5100, "dumbbell"],
  ["Boldfit Gym Gloves", "Boldfit", "", "gym", 299, 799, 4.1, 7100, "gym,gloves"],
  ["Cosco Skipping Rope", "Cosco", "", "gym", 199, 350, 4.2, 9200, "jump,rope"],
  ["Nivia Sports Water Bottle", "Nivia", "1 L", "accessories", 249, 399, 4.0, 3320, "sports,bottle"],
  ["Nivia Gym Duffle Bag", "Nivia", "", "accessories", 699, 1299, 4.1, 2120, "duffel,bag"],
];

export const sportsFitnessConfig: CategoryConfig = {
  slug: "sports-fitness",
  name: "Sports & Fitness",
  emoji: "🏏",
  tagline: "Gear for badminton, football, cricket, yoga and the gym. Free delivery above ₹499.",
  brands: ["Nivia", "Cosco", "Boldfit", "Yonex"],
  subcategories: [
    sub("badminton", "Badminton", "🏸", "badminton", 951),
    sub("football", "Football", "⚽", "football", 952),
    sub("cricket", "Cricket", "🏏", "cricket,bat", 953),
    sub("yoga", "Yoga & Recovery", "🧘", "yoga,mat", 954),
    sub("gym", "Gym Equipment", "🏋️", "dumbbell", 955),
    sub("accessories", "Bottles & Bags", "🎒", "sports,bottle", 956),
  ],
  products: buildProducts(600, rows),
  priceMax: 5000,
  priceStep: 100,
  freeDeliveryMin: 499,
};