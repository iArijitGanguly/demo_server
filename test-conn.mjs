import mariadb from 'mariadb';

const pool = mariadb.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: 'toor',
  database: 'demo_db',
  connectionLimit: 5
});

try {
  const conn = await pool.getConnection();
  console.log('Connected!');
  const rows = await conn.query('SELECT 1');
  console.log(rows);
  conn.release();
} catch (err) {
  console.error('Failed:', err);
} finally {
  await pool.end();
}