import type { CategoryConfig } from "../types";
import { groceryProducts } from "./groceryProducts";
import { grocerySubcategories } from "./grocerySubcategories";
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
  emoji: "🛒",
  tagline: "Fresh Groceries, Delivered to Your Door. Free delivery above ₹499.",
  brands: ["Tata", "Aashirvaad", "Amul", "Fortune"],
  subcategories: grocerySubcategories,
  products: groceryProducts,
  priceMax: 4000,
  priceStep: 50,
  freeDeliveryMin: 499,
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