import prisma from "../config/prisma.js";

// 1. DAILY SALES
export const getDailySalesService = async () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return await prisma.invoice.aggregate({
    _sum: {
      totalAmount: true,
    },
    _count: {
      id: true,
    },
    where: {
      createdAt: {
        gte: today,
      },
    },
  });
};

// 2. MONTHLY SALES
export const getMonthlySalesService = async () => {
  const start = new Date();
  start.setDate(1);
  start.setHours(0, 0, 0, 0);

  return await prisma.invoice.aggregate({
    _sum: {
      totalAmount: true,
    },
    _count: {
      id: true,
    },
    where: {
      createdAt: {
        gte: start,
      },
    },
  });
};

// 3. PRODUCT-WISE SALES
export const getProductSalesService = async () => {
  return await prisma.invoiceItem.groupBy({
    by: ["productId"],
    _sum: {
      quantity: true,
      subtotal: true,
    },
  });
};

// 4. STOCK REPORT
export const getStockReportService = async () => {
  return await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      stockQty: true,
      sellingPrice: true,
    },
  });
};
export const getSalesByDateService = async (from, to) => {
  return await prisma.invoice.aggregate({
    _sum: { totalAmount: true },
    _count: { id: true },
    where: {
      createdAt: {
        gte: new Date(from),
        lte: new Date(to),
      },
    },
  });
};