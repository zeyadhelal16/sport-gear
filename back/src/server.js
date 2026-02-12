require("dotenv").config();
const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// اتصال PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT, 10),
});

const messages = {
  en: {
    fetchError: "Error fetching data",
    invalidOrder: "Invalid request data",
    outOfStock: "Unfortunately, the product is sold out or the requested quantity is not available.",
    orderSuccess: "Order completed successfully ✅",
    serverError: "Server error during request processing",
  },
  ar: {
    fetchError: "خطأ في جلب البيانات",
    invalidOrder: "بيانات الطلب غير صالحة",
    outOfStock: "للأسف المنتج خلص أو الكمية المطلوبة غير متوفرة",
    orderSuccess: "تم الطلب بنجاح ✅",
    serverError: "حدث خطأ في السيرفر أثناء تنفيذ الطلب",
  },
};

function getLang(req) {
  const header = String(req.headers["accept-language"] || "").toLowerCase();
  if (header.includes("ar")) {
    return "ar";
  }
  return "en";
}

function t(req, key) {
  const lang = getLang(req);
  return (messages[lang] && messages[lang][key]) || messages.en[key] || key;
}

// تأكيد الاتصال
pool.query("SELECT NOW()", (err, result) => {
  if (err) {
    console.error("❌ DB ERROR:", err.message);
  } else {
    console.log("✅ DB Connected:", result.rows[0].now);
  }
});

// ملفات الفرونت (Static Files)
app.use(express.static(path.join(__dirname, "../../docs")));

// 1. API تجيب كل المنتجات وحالتها (هل خلصت أم لا)
app.get("/items", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id,
        name,
        category,
        price,
        image,
        description,
        stock,
        (stock <= 0) AS is_finished 
      FROM products
      ORDER BY id ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: t(req, "fetchError") });
  }
});

// 2. الـ API الأهم: تنفيذ الطلب وخصم المخزون (بشكل آمن)
app.post("/order", async (req, res) => {
  const { productId, quantity } = req.body;

  // ?????? ?? ????????
  if (!productId || !quantity || quantity <= 0) {
    return res.status(400).json({ message: t(req, "invalidOrder") });
  }

  try {
    const result = await pool.query(
      `UPDATE products 
       SET stock = stock - $1 
       WHERE id = $2 AND stock >= $1 
       RETURNING id, name, stock`,
      [quantity, productId]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: t(req, "outOfStock") });
    }

    res.json({ message: t(req, "orderSuccess"), product: result.rows[0] });
  } catch (err) {
    console.error("ORDER ERROR:", err);
    res.status(500).json({ message: t(req, "serverError") });
  }
});

// ????? ???????
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
