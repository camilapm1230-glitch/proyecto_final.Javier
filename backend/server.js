const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'demo_semgrep', // Pon el nombre exacto de la BD que creaste
  password: 'tu_password',  // Si dejaste trust, puedes dejarlo vacío '' o poner la clave
  port: 5432,
});

// Único endpoint (POST) - ERROR INTENCIONAL: SQL Injection
app.post('/api/notas', async (req, res) => {
  const { titulo } = req.body;
  // Semgrep detectará la concatenación directa en pool.query
  const query = `INSERT INTO notas (titulo) VALUES ('${titulo}') RETURNING *`;
  const result = await pool.query(query);
  res.json(result.rows[0]);
});

app.listen(3000, () => console.log('Backend corriendo en http://localhost:3000'));