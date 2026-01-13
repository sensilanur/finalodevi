require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

/* CORS */
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true
  })
);

/* JSON BODY */
app.use(express.json());

/* ROUTES */
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/products", require("./src/routes/productRoutes"));
app.use("/api/categories", require("./src/routes/categoryRoutes"));

/* ✅ PORT TANIMI */
const PORT = process.env.PORT || 5000;

/* ✅ Mobil erişim için 0.0.0.0 */
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server çalışıyor: http://0.0.0.0:${PORT}`);
});
