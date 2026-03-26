import express from "express";
import prisma from "../config/prisma.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// CREATE BRAND
router.post("/", verifyToken, async (req, res) => {
  try {
    const brand = await prisma.brand.create({
      data: { name: req.body.name },
    });

    res.json({ brand });

  } catch (err) {
    res.status(400).json({ message: "Brand exists" });
  }
});

// GET BRANDS
router.get("/", verifyToken, async (req, res) => {
  const brands = await prisma.brand.findMany({
    orderBy: { name: "asc" },
  });

  res.json({ brands });
});

export default router;