console.log('✅ users.js aktif dan terbaca');

const express = require('express');
const router = express.Router();
const pool = require('../db/pool');
const verifyToken = require('../middleware/auth');
const bcrypt = require('bcryptjs');

// ================================
// 1️⃣ GET PROFILE USER LOGIN
// ================================
router.get('/profile', verifyToken, async (req, res) => {
  try {
    console.log("🔥 req.user =", req.user);

    const result = await pool.query(
      `SELECT id, name, username, email, role, created_at
       FROM users
       WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.json({
      message: "Success get profile",
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil profile' });
  }
});


// ================================
// 2️⃣ REGISTER USER BARU (ADMIN)
// ================================
router.post('/register', verifyToken, async (req, res) => {
  const { name, username, password, email, role } = req.body;

  if (!name || !username || !password) {
    return res.status(400).json({
      message: "name, username, password wajib diisi"
    });
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const result = await pool.query(
      `INSERT INTO users (name, username, password, email, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, username, email, role`,
      [name, username, hashedPassword, email, role || 'kasir']
    );

    res.status(201).json({
      message: "Registrasi berhasil",
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal registrasi user' });
  }
});


// ================================
// 3️⃣ DEACTIVATE USER (BODY: { id })
// ================================
router.put('/deactivate-user', verifyToken, async (req, res) => {
  try {
    const loginUser = req.user; // user yang sedang login
    const { id } = req.body;

    // === hanya admin yang boleh ===
    if (loginUser.role !== 'admin') {
      return res.status(403).json({
        message: "Akses ditolak: hanya admin yang boleh menonaktifkan user"
      });
    }

    // === id wajib ada ===
    if (!id) {
      return res.status(400).json({
        message: "id wajib diisi di request body"
      });
    }

    // === admin tidak boleh menonaktifkan dirinya sendiri ===
    if (loginUser.id == id) {
      return res.status(403).json({
        message: "Admin tidak boleh menonaktifkan dirinya sendiri"
      });
    }

    // === update pengguna ===
    const result = await pool.query(
      `UPDATE users
       SET is_active = false
       WHERE id = $1
       RETURNING id, name, username, email, role, is_active`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.json({
      message: "User berhasil dinonaktifkan",
      data: result.rows[0]
    });

  } catch (error) {
    console.error("🔥 ERROR DEACTIVATE USER:", error);
    res.status(500).json({ message: 'Gagal menonaktifkan user' });
  }
});



module.exports = router;
