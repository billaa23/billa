const express = require("express");
const router = express.Router();
const pool = require("../db/pool");
const verifyToken = require("../middleware/auth");

// ======================
// KASIR & ADMIN LIHAT TRANSAKSI
// ======================
router.get("/", verifyToken, async (req, res) => {
  if (!["admin", "kasir"].includes(req.user.role)) {
    return res.status(403).json({ message: "Akses ditolak" });
  }

  try {
    const result = await pool.query(`
      SELECT 
        t.id,
        u.username,
        t.total,
        t.status,
        t.created_at
      FROM transactions t
      JOIN users u ON t.user_id = u.id
      ORDER BY t.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal ambil transaksi" });
  }
});


// ======================
// CUSTOMER CHECKOUT
// ======================
router.post("/customer", verifyToken, async (req, res) => {
  const { items, total } = req.body;

  if (req.user.role !== "customer") {
    return res.status(403).json({ message: "Akses ditolak" });
  }

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Keranjang kosong" });
  }

  try {
    // 1️⃣ buat transaksi
    const trx = await pool.query(`
      INSERT INTO transactions (user_id, total, status)
      VALUES ($1, $2, 'paid')
      RETURNING *
    `, [req.user.id, total]);

    const transactionId = trx.rows[0].id;

    // 2️⃣ simpan item transaksi
    for (const item of items) {
      await pool.query(`
        INSERT INTO transaction_items (transaction_id, product_id, qty, price)
        VALUES ($1, $2, 1, $3)
      `, [transactionId, item.product_id, item.price]);

      // 3️⃣ kurangi stok
      await pool.query(`
        UPDATE products
        SET stock = stock - 1
        WHERE id = $1
      `, [item.product_id]);
    }

    res.status(201).json({
      message: "Checkout berhasil",
      transaction: trx.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Checkout gagal" });
  }
});

module.exports = router;
