// server.js
const express = require('express');
const authRoutes = require('./src/routes/auth');
require('dotenv').config();

const app = express();
app.use(express.json());

// semua route auth (/auth/login, /auth/refresh, /auth/logout)
app.use('/auth', authRoutes);

const PORT = process.env.PORT || 4009;
app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));
