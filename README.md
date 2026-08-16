# API Connect - MVP Back-end

![Node.js](https://img.shields.io/badge/Node.js-24.x-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-black?style=for-the-badge&logo=express)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)

## Sobre o Projeto

A **API Connect** é uma API RESTful desenvolvida em **Node.js** e **Express** projetada para servir como o MVP (Produto Mínimo Viável) de gerenciamento de usuários de uma startup. 

O projeto adota rigorosamente o princípio da **Separação de Responsabilidades (*Separation of Concerns - SoC*)**, isolando a camada de servidor, roteamento, controle de regras de negócio e persistência de dados simulada em memória RAM.

---

## Tecnologias Utilizadas

* **Node.js**: Ambiente de execução JavaScript no lado do servidor.
* **Express.js**: Framework web rápido e minimalista para criação de rotas e middlewares.
* **Dotenv**: Gerenciamento de variáveis de ambiente.
* **Thunder Client / Postman**: Ferramentas para validação e testes dos endpoints HTTP.

---

## Estrutura de Diretórios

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
```

## Passo a Passo para Execução Local
**Pré-requisitos**
Antes de começar, certifique-se de ter instalado em sua máquina:

**Node.js (versão 18 ou superior)***

**Git**

1. Clonar o Repositório
Abra o terminal e execute o comando para clonar o repositório em sua máquina:
git clone [https://github.com/muka00/api-connect-Samuel-Fernandes.git](https://github.com/muka00/api-connect-Samuel-Fernandes.git)

---

2. Acessar a Pasta do Projeto
Navegue para o diretório do projeto clonado:
cd api-connect-Samuel-Fernandes

---

3. Instalar as Dependências
Execute o comando abaixo para baixar e instalar todas as dependências do projeto (express, dotenv, etc.):
npm install

---

4. Iniciar o Servidor
Para colocar a API em execução, rode o comando:
node server.js

---

Se tudo estiver correto, você verá a confirmação no terminal:

Servidor rodando com sucesso na porta 3000 🚀

A API estará pronta para receber requisições em: http://localhost:3000

---
## Documentação das Rotas da API
Todas as requisições devem utilizar o prefixo /api.
```text
| Método | Endpoint            | Descrição                                    | Status de Sucesso | Status de Erro                     |
|--------|---------------------|----------------------------------------------|-------------------|------------------------------------|
| GET    | /api/usuarios       | Retorna a lista de todos os usuários         | 200 OK            | -                                  |
| GET    | /api/usuarios/:id   | Busca um usuário específico pelo ID          | 200 OK            | 400 Bad Request / 404 Not Found    |
| POST   | /api/usuarios       | Cadastra um novo usuário                     | 201 Created       | 400 Bad Request                    |
| PUT    | /api/usuarios/:id   | Atualiza os dados de um usuário existente    | 200 OK            | 400 Bad Request / 404 Not Found    |
| DELETE | /api/usuarios/:id   | Remove um usuário pelo ID                    | 200 OK            | 400 Bad Request / 404 Not Found    |

```
---

## Exemplos de Requisições e Respostas

1. Cadastro de Usuário (POST /api/usuarios)
Body (JSON enviado):
```text
{
  "nome": "Lucas Silva",
  "email": "lucas.silva@exemplo.com"
}
```
**Resposta de Sucesso (201 Created):**

---

```text
{
  "success": true,
  "message": "Usuário cadastrado com sucesso.",
  "data": {
    "id": 3,
    "nome": "Lucas Silva",
    "email": "lucas.silva@exemplo.com"
  }
}
```
**Resposta de Erro de Validação (400 Bad Request):**

---

```text
{
  "success": false,
  "error": "O campo \"email\" é obrigatório e deve conter um endereço de e-mail válido."
}
```
---
 
 2. Busca por ID Inexistente (GET /api/usuarios/999)

**Resposta (404 Not Found):**
 ```text
{
  "error": "Usuário não encontrado."
}
```