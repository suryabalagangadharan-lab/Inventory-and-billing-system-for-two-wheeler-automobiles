import prisma from "../config/prisma.js";

export const createProductService = async (data) => {
  return await prisma.product.create({
    data,
  });
};

export const getProductsService = async () => {
  return await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      brand: true, // ✅ ADD THIS
    },
  });
};