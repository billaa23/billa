// src/routes/categories.js

const express = require('express');
const router = express.Router();
const pool = require('../db/pool');
const verifyToken = require('../middleware/auth.js');


/// ===============================
// GET - Ambil semua kategori (Hanya Admin)
// ===============================
router.get('/', verifyToken, async (req, res) => {
  try {
    // Hanya admin yang boleh
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Akses ditolak'
      });
    }

    const result = await pool.query(
      'SELECT * FROM categories ORDER BY id ASC'
    );
    
    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil kategori' });
  }
});


// ===============================
// GET - Ambil kategori berdasarkan ID
// ===============================
router.get('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'SELECT * FROM categories WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Kategori tidak ditemukan' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil kategori' });
  }
});

// ===============================
// POST - Tambah kategori baru
// ===============================
router.post('/', verifyToken, async (req, res) => {
  const { name, description } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal menambah kategori' });
  }
});

// ===============================
// PUT - Update kategori
// ===============================
router.put('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;

  try {
    const result = await pool.query(
      'UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *',
      [name, description, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Kategori tidak ditemukan' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal memperbarui kategori' });
  }
});

// ===============================
// DELETE - Hapus kategori
// ===============================
router.delete('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM categories WHERE id = $1', [id]);
    res.json({ message: 'Kategori berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal menghapus kategori' });
  }
});

module.exports = router;
