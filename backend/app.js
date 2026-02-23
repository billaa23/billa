// app.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4005;

app.use(cors());
app.use(express.json());

// === ROUTES ===
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const productRoutes = require('./src/routes/products'); // ✅ pastikan path-nya ini betul
const categoryRoutes = require('./src/routes/categories');
const transactionRoutes = require('./src/routes/transactions');


// === Gunakan route tanpa prefix /api ===
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/products', productRoutes); // ✅ pastikan ini aktif
app.use('/categories', categoryRoutes);
app.use('/transactions', transactionRoutes);


// === Root route ===
app.get('/', (req, res) => {
  res.send('🚀 API Toko Elektronik Running on localhost:3005');
});

// === Jalankan server ===
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
