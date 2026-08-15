/**
 * server.js
 * Ponto de entrada da aplicação
 */

const express = require('express');
require('dotenv').config();

const connectRoutes = require('./src/routes/connectRoutes');

const app = express();

// Middleware obrigatório para ler JSON no corpo da requisição
app.use(express.json());

// Registro das rotas sob o prefixo /api
app.use('/api', connectRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando com sucesso na porta ${PORT} 🚀`);
});