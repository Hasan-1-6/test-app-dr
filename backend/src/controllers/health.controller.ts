import type { RequestHandler } from "express";
import { checkDatabaseConnection } from "../services/health.service.js";

export const getHealth: RequestHandler = async (_req, res) => {
  try {
    await checkDatabaseConnection();
    res.status(200).json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Database health check failed:", error);
    res.status(503).json({ status: "error", database: "unavailable" });
  }
};
