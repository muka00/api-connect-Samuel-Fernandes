/**
 * src/data/mockData.js
 * Camada de Persistência Simulada em Memória
 */

const users = [
  {
    id: 1,
    nome: "Ana Silva",
    email: "ana.silva@exemplo.com"
  },
  {
    id: 2,
    nome: "Carlos Eduardo",
    email: "carlos.eduardo@exemplo.com"
  }
];

let currentId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;

const generateNextId = () => {
  currentId += 1;
  return currentId;
};

module.exports = {
  users,
  generateNextId
};