import express from "express";
import { verifyToken, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/protected", verifyToken, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

router.get("/admin", verifyToken, adminOnly, (req, res) => {
  res.json({
    message: "Admin access granted",
  });
});

export default router;