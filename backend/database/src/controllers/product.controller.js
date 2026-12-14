import { getProducts } from "../services/product.service.js";
export const listProducts = async (_req, res) => {
    const products = await getProducts();
    res.status(200).json(products);
};
