import { createInvoiceService } from "../services/invoiceService.js";

export const createInvoice = async (req, res) => {
  try {
    const invoice = await createInvoiceService(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      invoice,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};