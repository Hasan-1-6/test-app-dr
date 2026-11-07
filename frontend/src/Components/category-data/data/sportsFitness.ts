import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["Yonex Muscle Power 29 Badminton Racquet", "Yonex", 1099, 1750, 4.3, 8120, "badminton"],
  ["Yonex Mavis 350 Nylon Shuttlecocks", "Yonex", 749, 899, 4.4, 15210, "shuttlecock"],
  ["Yonex GR 303 Badminton Racquet", "Yonex", 649, 899, 4.2, 9120, "badminton,racket"],
  ["Nivia Pro Football", "Nivia", 599, 999, 4.3, 11200, "football"],
  ["Nivia Storm Football Shoes", "Nivia", 1299, 2199, 4.1, 2320, "football,boots"],
  ["Cosco Kashmir Willow Cricket Bat", "Cosco", 699, 1200, 4.2, 5120, "cricket,bat"],
  ["Cosco Cricket Tennis Balls", "Cosco", 249, 400, 4.1, 3120, "cricket,ball"],
  ["Boldfit Yoga Mat", "Boldfit", 499, 1999, 4.3, 42100, "yoga,mat"],
  ["Boldfit Resistance Bands Set", "Boldfit", 399, 999, 4.2, 12220, "resistance,band"],
  ["Boldfit Foam Roller", "Boldfit", 599, 1499, 4.3, 4120, "foam,roller"],
  ["Boldfit Adjustable Dumbbell Set", "Boldfit", 2499, 4999, 4.2, 5100, "dumbbell"],
  ["Boldfit Gym Gloves", "Boldfit", 299, 799, 4.1, 7100, "gym,gloves"],
  ["Cosco Skipping Rope", "Cosco", 199, 350, 4.2, 9200, "jump,rope"],
  ["Nivia Sports Water Bottle", "Nivia", 249, 399, 4.0, 3320, "sports,bottle"],
  ["Nivia Gym Duffle Bag", "Nivia", 699, 1299, 4.1, 2120, "duffel,bag"],
];

export const sportsFitnessConfig: CategoryConfig = {
  slug: "sports-fitness",
  name: "Sports & Fitness",
  tagline: "Gear for badminton, football, cricket, yoga and the gym.",
  brands: ["Nivia", "Cosco", "Boldfit", "Yonex"],
  products: buildProducts(600, rows),
};
