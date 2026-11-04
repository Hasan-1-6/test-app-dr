import type { Category } from "../types";

const make = (name: string, slug: string): Category => ({ name, slug, path: `/${slug}` });

export const categories: Category[] = [
  make("Electronics", "electronics"),
  make("Fashion", "fashion"),
  make("Home & Kitchen", "home-kitchen"),
  make("Beauty", "beauty"),
  make("Sports & Fitness", "sports-fitness"),
  make("Toys & Games", "toys-games"),
  make("Grocery", "grocery"),
  make("Daily Need", "daily-need"),
];