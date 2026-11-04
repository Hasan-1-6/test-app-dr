import type { Subcategory } from "../types";

const img = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

const base: Subcategory[] = [
  { id: "fruits-vegetables", name: "Fruits & Vegetables", emoji: "🥬", image: img("photo-1610832958506-aa56368176cf") },
  { id: "dairy-eggs", name: "Dairy & Eggs", emoji: "🥛", image: img("photo-1550583724-b2692b85b150") },
  { id: "rice-atta-pulses", name: "Rice, Atta & Pulses", emoji: "🌾", image: img("photo-1586201375761-83865001e31c") },
  { id: "snacks-biscuits", name: "Snacks & Biscuits", emoji: "🍪", image: img("photo-1621939514649-280e2ee25f60") },
  { id: "beverages-juices", name: "Beverages & Juices", emoji: "🧃", image: img("photo-1622483767028-3f66f32aef97") },
  { id: "breakfast-cereals", name: "Breakfast & Cereals", emoji: "🥣", image: img("photo-1517093602195-b40af9688b46") },
  { id: "oil-spices", name: "Cooking Oil & Spices", emoji: "🌶️", image: img("photo-1596040033229-a9821ebd058d") },
  { id: "packaged-frozen", name: "Packaged & Frozen Foods", emoji: "🧊", image: img("photo-1584568694244-14fbdf83bd30") },
];

export const grocerySubcategories: Subcategory[] = base.map((s) => ({ ...s, query: s.name }));

export const bannerImage = img("photo-1542838132-92c53300491e", 1600);