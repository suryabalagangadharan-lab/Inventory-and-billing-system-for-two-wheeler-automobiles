import prisma from "../config/prisma.js";

export const createServiceJobService = async (data, userId) => {
  const {
    customerName,
    phone,
    bikeNumber,
    bikeModel,
    problemNote,
    labourCharge,
    items,
  } = data;

  return await prisma.$transaction(async (tx) => {
    let partsTotal = 0;

    // validate + calculate
    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) throw new Error("Product not found");

      if (product.stockQty < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      partsTotal += item.quantity * product.sellingPrice;
    }

    const totalAmount = partsTotal + labourCharge;

    // create service job
    const service = await tx.serviceJob.create({
      data: {
        customerName,
        phone,
        bikeNumber,
        bikeModel,
        problemNote,
        labourCharge,
        totalAmount,
        createdBy: userId,
      },
    });

    // process items
    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });

      const subtotal = item.quantity * product.sellingPrice;

      await tx.serviceItem.create({
        data: {
          serviceId: service.id,
          productId: item.productId,
          quantity: item.quantity,
          price: product.sellingPrice,
          subtotal,
        },
      });

      // reduce stock
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stockQty: {
            decrement: item.quantity,
          },
        },
      });

      // stock log
      await tx.stockLog.create({
        data: {
          productId: item.productId,
          changeQty: -item.quantity,
          type: "OUT",
          reason: "Service",
          createdBy: userId,
        },
      });
    }

    return service;
  });
};