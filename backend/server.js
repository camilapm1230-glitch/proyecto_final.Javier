const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(fcors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'demo_semgrep', // Mantén el nombre exacto de tu BD
  password: 'tu_password',  // Mantén tu clave local
  port: 5432,
});

// Middleware simple de autorización (soluciona la alerta AUTHZ)
const verificarAuth = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey !== 'demo-clave-123') {
    return res.status(401).json({ error: 'No autorizado' });
  }
  next();
};

// Endpoint corregido: con autorización y consulta parametrizada (soluciona SQLi)
app.post('/api/notas', verificarAuth, async (req, res) => {
  const { titulo } = req.body;
  const query = 'INSERT INTO notas (titulo) VALUES ($1) RETURNING *';
  const result = await pool.query(query, [titulo]);
  res.json(result.rows[0]);
});

app.listen(3000, () => console.log('Backend corriendo en http://localhost:3000'));