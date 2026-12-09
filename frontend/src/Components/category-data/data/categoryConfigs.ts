import type { CategoryConfig } from "../types";
import { groceryProducts } from "./groceryProducts";
import { electronicsConfig } from "./electronics";
import { fashionConfig } from "./fashion";
import { homeKitchenConfig } from "./homeKitchen";
import { beautyConfig } from "./beauty";
import { sportsFitnessConfig } from "./sportsFitness";
import { toysGamesConfig } from "./toysGames";
import { dailyNeedConfig } from "./dailyNeed";

export const groceryConfig: CategoryConfig = {
  slug: "grocery",
  name: "Grocery",
  tagline: "Fresh groceries, delivered to your door.",
  brands: ["Tata", "Aashirvaad", "Amul", "Fortune"],
  products: groceryProducts,
};

export const categoryConfigs: Record<string, CategoryConfig> = {
  electronics: electronicsConfig,
  fashion: fashionConfig,
  "home-kitchen": homeKitchenConfig,
  beauty: beautyConfig,
  "sports-fitness": sportsFitnessConfig,
  "toys-games": toysGamesConfig,
  grocery: groceryConfig,
  "daily-need": dailyNeedConfig,
};
