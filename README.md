# 🚀 API Connect - MVP Back-end

![Node.js](https://img.shields.io/badge/Node.js-24.x-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-black?style=for-the-badge&logo=express)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)

## 📌 Sobre o Projeto

A **API Connect** é uma API RESTful desenvolvida em **Node.js** e **Express** projetada para servir como o MVP (Produto Mínimo Viável) de gerenciamento de usuários de uma startup. 

O projeto adota rigorosamente o princípio da **Separação de Responsabilidades (*Separation of Concerns - SoC*)**, isolando a camada de servidor, roteamento, controle de regras de negócio e persistência de dados simulada em memória RAM.

---

## 🛠️ Tecnologias Utilizadas

* **Node.js**: Ambiente de execução JavaScript no lado do servidor.
* **Express.js**: Framework web rápido e minimalista para criação de rotas e middlewares.
* **Dotenv**: Gerenciamento de variáveis de ambiente.
* **Thunder Client / Postman**: Ferramentas para validação e testes dos endpoints HTTP.

---

## 📁 Estrutura de Diretórios

```text
api-connect/
├── src/
│   ├── controllers/
│   │   └── connectController.js   # Regras de negócio e validações
│   ├── data/
│   │   └── mockData.js            # Persistência simulada em memória
│   └── routes/
│       └── connectRoutes.js       # Mapeamento dos endpoints HTTP
├── .env                           # Variáveis de ambiente
├── .gitignore                     # Arquivos ignorados pelo Git
├── package.json                   # Manifesto de dependências e scripts
└── server.js                      # Ponto de entrada (Entry Point) da aplicação