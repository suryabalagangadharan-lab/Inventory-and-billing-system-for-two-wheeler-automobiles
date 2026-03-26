import express from "express";
import {
  getDailySales,
  getMonthlySales,
  getProductSales,
  getStockReport,
  getSalesByDate,
} from "../controllers/reportController.js";
import { verifyToken, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/daily", verifyToken, adminOnly, getDailySales);
router.get("/monthly", verifyToken, adminOnly, getMonthlySales);
router.get("/product", verifyToken, adminOnly, getProductSales);
router.get("/stock", verifyToken, adminOnly, getStockReport);
router.get("/range", verifyToken, adminOnly, getSalesByDate);

export default router;