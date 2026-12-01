import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

let pool;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '12345',
      database: process.env.DB_DATABASE || 'minijuego_db',
      connectionLimit: 10,
      allowPublicKeyRetrieval: true,
    });
  }
  return pool;
}

export async function query(sql, params = []) {
  const connection = await getPool().execute(sql, params);
  return connection[0];
}

export async function close() {
  await pool.end();
}