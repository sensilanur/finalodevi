const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getMyProducts
} = require("../controllers/productController");

const auth = require("../middlewares/authMiddleware");

router.get("/", getProducts);

router.post("/", auth, createProduct);

router.get("/my", auth, getMyProducts);

module.exports = router;
