// bd/conexion.js
require('dotenv').config();
const mysql = require('mysql2/promise');

// Usamos un POOL (mejor que conexión simple)
const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Probar conexión
(async () => {
  try {
    const conexion = await db.getConnection();
    console.log("✅ Conectado a MySQL con Pool (mysql2/promise)");
    conexion.release();
  } catch (error) {
    console.log("❌ Error conectando a MySQL:", error);
  }
})();

module.exports = db;
