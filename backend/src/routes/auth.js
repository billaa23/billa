// src/routes/auth.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const pool = require('../db/pool'); // import pool yang sudah diexport

require('dotenv').config();

// =======================
// LOGIN
// =======================
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'User tidak ditemukan' });
    }

    const user = result.rows[0];

    // 🔥 Bandingkan password hash
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Password salah' });
    }

    // Access Token (15 menit)
    const accessToken = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: '1h' }
    );

    // Refresh Token (7 hari)
    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    // Simpan refresh token di tabel refresh_tokens
    await pool.query(
      'INSERT INTO refresh_tokens (user_id, token) VALUES ($1, $2)',
      [user.id, refreshToken]
    );

    return res.json({
      message: 'Login berhasil',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Kesalahan server' });
  }
});

// =======================
// REFRESH TOKEN
// =======================
router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token tidak ditemukan' });
  }

  try {
    // Cari token di tabel refresh_tokens
    const result = await pool.query(
      'SELECT * FROM refresh_tokens WHERE token = $1',
      [refreshToken]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({ message: 'Refresh token tidak valid' });
    }

    // Ambil user id dari token
    const tokenData = result.rows[0];

    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ message: 'Refresh token expired' });

      const newAccessToken = jwt.sign(
        { id: decoded.id },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
      );

      return res.json({ accessToken: newAccessToken });
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Kesalahan server' });
  }
});

// =======================
// LOGOUT
// =======================
router.post('/logout', async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ message: 'Refresh token wajib dikirim' });
  }

  try {
    // Hapus refresh token dari database
    const result = await pool.query(
      'DELETE FROM refresh_tokens WHERE token = $1 RETURNING *',
      [refreshToken]
    );

    if (result.rowCount === 0) {
      return res.status(400).json({ message: 'Refresh token tidak valid' });
    }

    return res.json({ message: 'Logout berhasil, token dihapus' });

  } catch (error) {
    console.error("🔥 LOGOUT ERROR:", error);
    return res.status(500).json({ message: 'Kesalahan server saat logout' });
  }
});

module.exports = router;
