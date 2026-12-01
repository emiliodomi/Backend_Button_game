import dotenv from 'dotenv';
dotenv.config();
import mysql from 'mysql2/promise';
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE
});
pool.execute('SELECT 1').then(([rows]) => {
  console.log('BD conectada');
  pool.end();
}).catch(e => {
  console.error('Error BD:', e.message);
  pool.end();
});