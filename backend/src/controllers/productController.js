import {
  createProductService,
  getProductsService,
} from "../services/productService.js";

export const createProduct = async (req, res) => {
  try {
    const product = await createProductService(req.body);

    res.status(201).json({
      success: true,
      product,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const getProducts = async (req, res) => {
  const products = await getProductsService();

  res.json({
    success: true,
    products,
  });
};