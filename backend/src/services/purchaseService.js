import prisma from "../config/prisma.js";

export const createPurchaseService = async (data, userId) => {
  const {
    productId,
    quantity,
    purchasePrice,
    supplierName,
    billNumber,
    purchaseDate,
  } = data;

  return await prisma.$transaction(async (tx) => {
    // 1. create purchase
    const purchase = await tx.purchase.create({
      data: {
        productId,
        quantity,
        purchasePrice,
        supplierName,
        billNumber,
        purchaseDate: new Date(purchaseDate),
        createdBy: userId,
      },
    });

    // 2. update stock
    await tx.product.update({
      where: { id: productId },
      data: {
        stockQty: {
          increment: quantity,
        },
      },
    });

    // 3. stock log
    await tx.stockLog.create({
      data: {
        productId,
        changeQty: quantity,
        type: "IN",
        reason: "Purchase",
        createdBy: userId,
      },
    });

    return purchase;
  });
};