import {
  getDailySalesService,
  getMonthlySalesService,
  getProductSalesService,
  getStockReportService,
} from "../services/reportService.js";

export const getDailySales = async (req, res) => {
  const data = await getDailySalesService();
  res.json({ success: true, data });
};

export const getMonthlySales = async (req, res) => {
  const data = await getMonthlySalesService();
  res.json({ success: true, data });
};

export const getProductSales = async (req, res) => {
  const data = await getProductSalesService();
  res.json({ success: true, data });
};

export const getStockReport = async (req, res) => {
  const data = await getStockReportService();
  res.json({ success: true, data });
};
export const getSalesByDate = async (req, res) => {
  const { from, to } = req.query;

  const data = await getSalesByDateService(from, to);

  res.json({ success: true, data });
};