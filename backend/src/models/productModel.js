const pool = require("../config/db");

/* TÜM ÜRÜNLER (KATEGORİ ADIYLA) */
const getProducts = async () => {
  const result = await pool.query(`
    SELECT 
      products.id,
      products.title,
      products.price,
      products.description,
      products.image_url,
      categories.name AS category,
      products.created_at
    FROM products
    LEFT JOIN categories ON products.category_id = categories.id
    ORDER BY products.created_at DESC
  `);

  return result.rows;
};

/* ÜRÜN EKLE */
const createProduct = async (title, price, categoryId, userId) => {
  const result = await pool.query(
    `INSERT INTO products (title, price, category_id, user_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [title, price, categoryId, userId]
  );

  return result.rows[0];
};

/* KULLANICIYA AİT ÜRÜNLER */
const getProductsByUser = async (userId) => {
  const result = await pool.query(
    `
    SELECT 
      products.*,
      categories.name AS category
    FROM products
    LEFT JOIN categories ON products.category_id = categories.id
    WHERE products.user_id = $1
    `,
    [userId]
  );

  return result.rows;
};

module.exports = {
  getProducts,
  createProduct,
  getProductsByUser
};
