import type { RequestHandler } from "express";
import { getProducts } from "../services/product.service.js";

export const listProducts: RequestHandler = async (_req, res) => {
  const products = await getProducts();
  res.status(200).json(products);
};
