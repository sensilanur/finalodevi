const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// TÜM KATEGORİLER
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Kategoriler alınamadı" });
  }
});

module.exports = router;
