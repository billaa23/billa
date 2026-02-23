import bcrypt from "bcrypt";
import pkg from "pg";
const { Pool } = pkg;

// 🔴 TULIS LANGSUNG (BIAR GA RIBUT)
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "toko_elektronik2",
  password: "nabila123",
  port: 5432,
});

(async () => {
  try {
    const users = await pool.query("SELECT id, password FROM users");

    for (const user of users.rows) {
      if (!user.password) continue;

      // kalau sudah hash, skip
      if (user.password.startsWith("$2")) {
        console.log(`ℹ️ User ${user.id} sudah di-hash`);
        continue;
      }

      const hashed = await bcrypt.hash(String(user.password), 10);

      await pool.query(
        "UPDATE users SET password=$1 WHERE id=$2",
        [hashed, user.id]
      );

      console.log(`✅ User ${user.id} berhasil di-hash`);
    }

    console.log("🎉 SELESAI HASH SEMUA USER");
    pool.end();
  } catch (err) {
    console.error("❌ ERROR:", err.message);
    pool.end();
  }
})();
