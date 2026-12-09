# DevBurger — API

API back-end do DevBurger, em Node.js com Express, com PostgreSQL, MongoDB, autenticação em JWT e pagamento com Stripe.

![Prévia do projeto](https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80)

> A foto acima é ilustrativa. Esta é uma API back-end, sem interface visual.

## O que a API faz

- Servidor HTTP em Express, com entrada em `src/server.js` e rotas em `src/routes.js`
- Cadastro e login de usuários, com senha em bcrypt e token JWT
- Produtos e categorias, com upload de imagens com Multer
- Pedidos, com pagamento pelo Stripe
- Banco PostgreSQL com Sequelize e MongoDB com Mongoose
- Validação de dados com Yup

## Tecnologias

- Node.js
- Express 5
- Sequelize 6
- PostgreSQL
- Mongoose 9
- MongoDB
- JSON Web Token
- Stripe
- Bcrypt
- Multer
- Yup

## Como rodar

```bash
# clonar o projeto
git clone https://github.com/Leandro-T-Souza/dev-burger-api.git

# entrar na pasta
cd dev-burger-api

# instalar as dependências
pnpm install

# criar o arquivo .env a partir do exemplo e preencher as variáveis
cp .env.example .env
# APP_URL, APP_PORT, JWT_SECRET, JWT_EXPIRES_IN
# MONGO_URL
# PG_HOST, PG_PORT, PG_USER, PG_PASS, PG_DB, PG_DIALECT

# rodar em desenvolvimento
pnpm dev
```

## Estrutura

```
dev-burger-api/
├── .env.example          # Variáveis de ambiente
├── .sequelizerc          # Configuração do Sequelize CLI
├── package.json          # Script dev com node --watch
└── src/
    ├── server.js         # Servidor
    ├── app.js
    ├── routes.js         # Rotas da API
    ├── app/              # Controllers e middlewares
    ├── config/           # Banco de dados
    └── database/         # Migrations
```

## Autor

Leandro T. Souza — [GitHub](https://github.com/Leandro-T-Souza) — [LinkedIn](https://www.linkedin.com/in/leandrot-souza/)
