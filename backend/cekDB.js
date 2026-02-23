import pool from './src/db/pool.js';

(async () => {
  try {
    const res = await pool.query('SELECT current_database();');
    console.log('DB connected:', res.rows[0].current_database);
  } catch (err) {
    console.error('DB connection failed:', err.message);
  } finally {
    pool.end();
  }
})();
