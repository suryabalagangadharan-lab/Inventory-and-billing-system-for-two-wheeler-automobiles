import express from "express";
import { createPurchase } from "../controllers/purchaseController.js";
import { verifyToken, adminOnly } from "../middlewares/authMiddleware.js";
import prisma from "../config/prisma.js";

const router = express.Router();

router.post("/", verifyToken, adminOnly, createPurchase);
router.get("/", verifyToken, async (req, res) => {
  try {
    const purchases = await prisma.purchase.findMany({
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });

    res.json({ purchases });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;