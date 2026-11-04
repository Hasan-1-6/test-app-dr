import type { Product } from "../types";
import { productImage } from "../lib/images";

type Row = [string, string, string, string, number, number, number, number];
// [name, brand, unit, subcategoryId, price, originalPrice, rating, reviews]
const rows: Row[] = [
  ["Tata Basmati Rice", "Tata", "5 kg", "rice-atta-pulses", 549, 799, 4.5, 1861],
  ["Aashirvaad Shudh Chakki Atta", "Aashirvaad", "10 kg", "rice-atta-pulses", 465, 540, 4.6, 28410],
  ["Aashirvaad Multigrain Atta", "Aashirvaad", "5 kg", "rice-atta-pulses", 310, 380, 4.4, 5230],
  ["Tata Sampann Toor Dal", "Tata", "1 kg", "rice-atta-pulses", 169, 215, 3.4, 3120],
  ["Amul Butter", "Amul", "500 g", "dairy-eggs", 285, 295, 4.8, 18230],
  ["Amul Gold Milk", "Amul", "1 L", "dairy-eggs", 68, 70, 4.5, 6420],
  ["Amul Cheese Slices", "Amul", "200 g", "dairy-eggs", 130, 145, 4.6, 8740],
  ["Amul Pure Ghee Tin", "Amul", "5 L", "dairy-eggs", 3150, 3500, 4.7, 1620],
  ["Aashirvaad Svasti Cow Ghee", "Aashirvaad", "1 L", "dairy-eggs", 679, 780, 4.7, 4410],
  ["Fortune Dry Fruits Combo", "Fortune", "1 kg", "fruits-vegetables", 899, 1350, 3.7, 3937],
  ["Tata Soulfull Ragi Bites", "Tata", "250 g", "snacks-biscuits", 145, 190, 3.8, 2210],
  ["Tata Tea Gold", "Tata", "1 kg", "beverages-juices", 539, 650, 4.6, 7240],
  ["Amul Kool Kesar Milk", "Amul", "200 ml", "beverages-juices", 25, 30, 4.2, 1980],
  ["Tata Soulfull Masala Oats", "Tata", "500 g", "breakfast-cereals", 99, 135, 2.9, 2860],
  ["Fortune Sunflower Oil", "Fortune", "1 L", "oil-spices", 135, 175, 4.3, 21980],
  ["Fortune Rice Bran Oil", "Fortune", "5 L", "oil-spices", 749, 1050, 4.4, 5140],
  ["Tata Salt Iodised", "Tata", "1 kg", "oil-spices", 28, 30, 4.7, 12040],
  ["Fortune Soya Chunks", "Fortune", "200 g", "packaged-frozen", 42, 55, 3.9, 3350],
];

export const groceryProducts: Product[] = rows.map(
  ([name, brand, unit, subcategoryId, price, originalPrice, rating, reviews], i) => ({
    id: i + 1, name, brand, unit, subcategoryId, price, originalPrice, rating, reviews, image: productImage(name), query: name.replace(brand, "").trim() || name,
  })
);