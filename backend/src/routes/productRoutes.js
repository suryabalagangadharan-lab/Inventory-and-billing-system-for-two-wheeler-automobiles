import express from "express";
import { createProduct, getProducts } from "../controllers/productController.js";
import { verifyToken, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, adminOnly, createProduct);
router.get("/", verifyToken, getProducts);

export default router;