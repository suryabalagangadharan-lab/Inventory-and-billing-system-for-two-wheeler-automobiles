import express from "express";
import { createServiceJob } from "../controllers/serviceController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createServiceJob);

export default router;