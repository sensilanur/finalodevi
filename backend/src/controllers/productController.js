const Product = require("../models/productModel");

const getProducts = async (req, res) => {
  try {
    const products = await Product.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Ürünler alınamadı" });
  }
};

const createProduct = async (req, res) => {
  try {
    const { title, price, category_id } = req.body;

    const product = await Product.createProduct(
      title,
      price,
      category_id,
      req.user.id
    );

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ürün eklenemedi" });
  }
};

const getMyProducts = async (req, res) => {
  try {
    const products = await Product.getProductsByUser(req.user.id);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Ürünler alınamadı" });
  }
};

module.exports = {
  getProducts,
  createProduct,
  getMyProducts
};
