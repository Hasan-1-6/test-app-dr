import type { CategoryConfig } from "../types";
import { buildProducts } from "./helpers";
import type { Row } from "./helpers";

// [name, brand, price, originalPrice, rating, reviews, photoKeyword]
const rows: Row[] = [
  ["LEGO Classic Creative Brick Box", "LEGO", 2399, 3299, 4.8, 5120, "lego"],
  ["LEGO City Fire Truck", "LEGO", 1999, 2499, 4.7, 2210, "lego,city"],
  ["LEGO Creator Space Astronaut", "LEGO", 999, 1299, 4.6, 1810, "lego,space"],
  ["Hot Wheels 20-Car Gift Pack", "Hot Wheels", 1499, 2199, 4.7, 4410, "toy,cars"],
  ["Hot Wheels Track Builder Loop Kit", "Hot Wheels", 1299, 1999, 4.4, 2120, "hot,wheels"],
  ["Hot Wheels Single Car", "Hot Wheels", 149, 199, 4.6, 12100, "toy,car"],
  ["Funskool Monopoly", "Funskool", 699, 999, 4.5, 8120, "monopoly"],
  ["Funskool Scrabble", "Funskool", 549, 799, 4.6, 5220, "scrabble"],
  ["Hasbro Jenga Classic", "Hasbro", 649, 999, 4.5, 4110, "jenga"],
  ["Hasbro Connect 4", "Hasbro", 599, 899, 4.6, 6120, "connect,four"],
  ["Funskool Jigsaw Puzzle", "Funskool", 349, 599, 4.2, 1810, "jigsaw,puzzle"],
  ["Funskool Rubik's Cube", "Funskool", 299, 499, 4.4, 9100, "rubiks,cube"],
  ["Hasbro Play-Doh Modeling Compound", "Hasbro", 449, 699, 4.5, 3120, "play,dough"],
  ["Hasbro Transformers Action Figure", "Hasbro", 1299, 1999, 4.3, 2210, "transformers,toy"],
  ["Hasbro Nerf Elite Blaster", "Hasbro", 1299, 1999, 4.4, 3120, "nerf"],
];

export const toysGamesConfig: CategoryConfig = {
  slug: "toys-games",
  name: "Toys & Games",
  tagline: "Building sets, board games and toys for every age.",
  brands: ["LEGO", "Hot Wheels", "Funskool", "Hasbro"],
  products: buildProducts(700, rows),
};
