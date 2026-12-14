import express from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import healthRoutes from "./routes/health.routes.js";
import orderRoutes from "./routes/order.routes.js";
import productRoutes from "./routes/product.routes.js";
import cors from "cors";

export const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/orders", orderRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

