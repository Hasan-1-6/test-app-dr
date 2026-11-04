import type { CategoryConfig } from "../types";
import { buildProducts, sub } from "./helpers";
import type { Row } from "./helpers";

const rows: Row[] = [
  ["LEGO Classic Creative Brick Box", "LEGO", "484 pcs", "building", 2399, 3299, 4.8, 5120, "lego"],
  ["LEGO City Fire Truck", "LEGO", "", "building", 1999, 2499, 4.7, 2210, "lego,city"],
  ["LEGO Creator Space Astronaut", "LEGO", "", "building", 999, 1299, 4.6, 1810, "lego,space"],
  ["Hot Wheels 20-Car Gift Pack", "Hot Wheels", "", "vehicles", 1499, 2199, 4.7, 4410, "toy,cars"],
  ["Hot Wheels Track Builder Loop Kit", "Hot Wheels", "", "vehicles", 1299, 1999, 4.4, 2120, "hot,wheels"],
  ["Hot Wheels Single Car", "Hot Wheels", "", "vehicles", 149, 199, 4.6, 12100, "toy,car"],
  ["Funskool Monopoly", "Funskool", "", "board-games", 699, 999, 4.5, 8120, "monopoly"],
  ["Funskool Scrabble", "Funskool", "", "board-games", 549, 799, 4.6, 5220, "scrabble"],
  ["Hasbro Jenga Classic", "Hasbro", "", "board-games", 649, 999, 4.5, 4110, "jenga"],
  ["Hasbro Connect 4", "Hasbro", "", "board-games", 599, 899, 4.6, 6120, "connect,four"],
  ["Funskool Jigsaw Puzzle", "Funskool", "500 pcs", "puzzles-creative", 349, 599, 4.2, 1810, "jigsaw,puzzle"],
  ["Funskool Rubik's Cube", "Funskool", "3x3", "puzzles-creative", 299, 499, 4.4, 9100, "rubiks,cube"],
  ["Hasbro Play-Doh Modeling Compound", "Hasbro", "10 pack", "puzzles-creative", 449, 699, 4.5, 3120, "play,dough"],
  ["Hasbro Transformers Action Figure", "Hasbro", "", "action-play", 1299, 1999, 4.3, 2210, "transformers,toy"],
  ["Hasbro Nerf Elite Blaster", "Hasbro", "", "action-play", 1299, 1999, 4.4, 3120, "nerf"],
];

export const toysGamesConfig: CategoryConfig = {
  slug: "toys-games",
  name: "Toys & Games",
  emoji: "🧸",
  tagline: "Building sets, board games and toys for every age. Free delivery above ₹499.",
  brands: ["LEGO", "Hot Wheels", "Funskool", "Hasbro"],
  subcategories: [
    sub("building", "Building Sets", "🧱", "lego", 961),
    sub("vehicles", "Cars & Vehicles", "🚗", "toy,cars", 962),
    sub("board-games", "Board Games", "🎲", "monopoly", 963),
    sub("puzzles-creative", "Puzzles & Creative", "🧩", "jigsaw,puzzle", 964),
    sub("action-play", "Action & Play", "🤖", "transformers,toy", 965),
  ],
  products: buildProducts(700, rows),
  priceMax: 5000,
  priceStep: 100,
  freeDeliveryMin: 499,
};