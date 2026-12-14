import { Router } from "express";
import {
  createOrder,
  trackOrder,
} from "../controllers/order.controller.js";

const router = Router();

router.post("/", createOrder);
router.get("/track", trackOrder);

export default router;
