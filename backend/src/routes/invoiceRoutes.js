import express from "express";
import prisma from "../config/prisma.js"; // ✅ FIXED IMPORT
import { createInvoice } from "../controllers/invoiceController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// CREATE INVOICE
router.post("/", verifyToken, createInvoice);


router.get("/", verifyToken, async (req, res) => {
  try {
    const invoices = await prisma.invoice.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
      },
    });

    res.json({ invoices });

  } catch (err) {
    console.error("Fetch invoices error:", err);
    res.status(500).json({
      message: "Server error",
    });
  }
});
// GET INVOICE BY ID
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: req.params.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!invoice) {
      return res.status(404).json({
        message: "Invoice not found",
      });
    }

    res.json({ invoice });

  } catch (err) {
    console.error("Invoice fetch error:", err); // 🔥 VERY IMPORTANT
    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;