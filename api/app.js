// api/app.js
const express = require('express');
const tarefasRoutes = require('./routes/tarefasRoutes');

const app = express();

app.use(express.json());

app.use('/tarefas', tarefasRoutes);

app.get('/', (_req, res) => {
  res.json({ message: 'API de Tarefas está funcionando!' });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' });
});

module.exports = app;
