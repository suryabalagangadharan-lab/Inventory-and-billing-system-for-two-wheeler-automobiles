import prisma from "../config/prisma.js";

export const createInvoiceService = async (data, userId) => {
  const { customerName, customerPhone, paymentMethod, items } = data;

  return await prisma.$transaction(async (tx) => {
    let totalAmount = 0;

    // 1. validate + calculate total
    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new Error("Product not found");
      }

      if (product.stockQty < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      totalAmount += item.quantity * product.sellingPrice;
    }

    // 2. create invoice
    const invoice = await tx.invoice.create({
      data: {
        customerName,
        customerPhone,
        paymentMethod,
        totalAmount,
        createdBy: userId,
      },
    });

    // 3. process each item
    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });

      const subtotal = item.quantity * product.sellingPrice;

      // create invoice item
      await tx.invoiceItem.create({
        data: {
          invoiceId: invoice.id,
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
          reason: "Billing",
          createdBy: userId,
        },
      });
    }

    const fullInvoice = await tx.invoice.findUnique({
      where: { id: invoice.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return fullInvoice;
  });
};
