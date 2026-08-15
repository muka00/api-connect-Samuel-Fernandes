/**
 * src/controllers/connectController.js
 * Controlador de Usuários
 */

const { users, generateNextId } = require('../data/mockData');

// GET /api/usuarios
const getUsers = (req, res) => {
  return res.status(200).json(users);
};

// GET /api/usuarios/:id
const getUserById = (req, res) => {
  const userId = parseInt(req.params.id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({ success: false, error: 'O ID informado deve ser um número inteiro válido.' });
  }

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: 'Usuário não encontrado.' });
  }

  return res.status(200).json(user);
};

// POST /api/usuarios
const createUser = (req, res) => {
  const { nome, email } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'O campo "nome" é obrigatório e deve ser uma string não vazia.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'O campo "email" é obrigatório e deve conter um endereço de e-mail válido.'
    });
  }

  const sanitizedNome = nome.trim();
  const sanitizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(u => u.email === sanitizedEmail);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      error: 'O e-mail informado já está cadastrado na plataforma.'
    });
  }

  const newUser = {
    id: generateNextId(),
    nome: sanitizedNome,
    email: sanitizedEmail
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    message: 'Usuário cadastrado com sucesso.',
    data: newUser
  });
};

// PUT /api/usuarios/:id
const updateUser = (req, res) => {
  const userId = parseInt(req.params.id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({ success: false, error: 'O ID informado deve ser um número inteiro válido.' });
  }

  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado.' });
  }

  const { nome, email } = req.body;

  if (!nome && !email) {
    return res.status(400).json({ success: false, error: 'Informe ao menos um campo ("nome" ou "email") para atualização.' });
  }

  users[userIndex] = {
    ...users[userIndex],
    ...(nome && { nome: nome.trim() }),
    ...(email && { email: email.trim().toLowerCase() })
  };

  return res.status(200).json({
    success: true,
    message: 'Usuário atualizado com sucesso.',
    data: users[userIndex]
  });
};

// DELETE /api/usuarios/:id
const deleteUser = (req, res) => {
  const userId = parseInt(req.params.id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({ success: false, error: 'O ID informado deve ser um número inteiro válido.' });
  }

  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado.' });
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  return res.status(200).json({
    message: 'Usuário removido com sucesso.',
    user: deletedUser
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};