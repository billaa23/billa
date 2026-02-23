// src/routes/products.js
const express = require("express");
const router = express.Router();
const pool = require("../db/pool");
const verifyToken = require("../middleware/auth");  // <-- WAJIB ADA

// GET all products
// GET all products (admin, kasir, customer)
router.get("/", verifyToken, async (req, res) => {
  try {
    const allowedRoles = ["admin", "kasir", "customer"];

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Akses ditolak"
      });
    }

    const result = await pool.query(
      "SELECT * FROM products ORDER BY id ASC"
    );

    res.json({
      message: "Success get all products",
      data: result.rows
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed get products",
      error: err.message
    });
  }
});



// GET product by id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM products WHERE id = $1`, [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Success get product", data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed get product", error: err.message });
  }
});

// POST create product
router.post("/", async (req, res) => {
  console.log("==== POST /products BODY ====", req.body);
  try {
    const { category_id, name, description, price, stock } = req.body;

    if (category_id == null || name == null || price == null) {
      return res.status(400).json({ 
        message: "category_id, name, and price are required" 
      });
    }

    const result = await pool.query(
      `INSERT INTO products (category_id, name, description, price, stock)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [category_id, name, description || "", price, stock || 0]
    );

    res.status(201).json({ 
      message: "Product created successfully", 
      data: result.rows[0] 
    });
  } catch (err) {
    console.error("POST PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed create product", error: err.message });
  }
});


// PUT update product
router.put("/:id", async (req, res) => {
  console.log("BODY:", req.body);
  try {
    const { id } = req.params;
    const { category_id, name, description, price, stock } = req.body;

    if (category_id == null || name == null || price == null) {
  return res.status(400).json({ message: "category_id, name, and price are required" });
}

    const result = await pool.query(
      `UPDATE products
       SET category_id=$1, name=$2, description=$3, price=$4, stock=$5
       WHERE id=$6
       RETURNING *`,
      [category_id, name, description || "", price, stock || 0, id]
    );

    if (result.rows.length === 0) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product updated successfully", data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed update product", error: err.message });
  }
});

// DELETE product
// DELETE PRODUCT (Hanya admin, dan tidak boleh jika product dipakai di transaksi)
router.delete('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;

  // 1. Cek role admin
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: "Akses ditolak: hanya admin yang boleh menghapus produk"
    });
  }

  try {
    // 2. Cek apakah produk digunakan di transaksi
    const checkUse = await pool.query(`
      SELECT * FROM transaction_items WHERE product_id = $1
    `, [id]);

    if (checkUse.rowCount > 0) {
      return res.status(400).json({
        message: "Produk tidak bisa dihapus karena sudah digunakan di transaksi"
      });
    }

    // 3. Hapus produk
    const result = await pool.query(
      `DELETE FROM products WHERE id = $1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    res.json({
      message: "Produk berhasil dihapus",
      product: result.rows[0]
    });

  } catch (err) {
    console.error("🔥 DELETE PRODUCT ERROR:", err);
    res.status(500).json({
      message: "Gagal menghapus produk",
      error: err.message
    });
  }
});


module.exports = router;
