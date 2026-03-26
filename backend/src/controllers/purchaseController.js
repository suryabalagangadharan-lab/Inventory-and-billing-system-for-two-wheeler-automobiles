import { createPurchaseService } from "../services/purchaseService.js";

export const createPurchase = async (req, res) => {
  try {
    const purchase = await createPurchaseService(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      purchase,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};