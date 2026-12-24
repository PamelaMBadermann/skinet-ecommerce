
# 🛒 Skinet E-commerce

![.NET](https://img.shields.io/badge/.NET-9-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-2022-CC2927?style=flat-square)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

🚧 **Projeto em desenvolvimento**

O Skinet é um projeto de estudos de um e-commerce Full Stack, desenvolvido com **C#, .NET 9, Angular 21, SQL Server e Redis**.

Estou desenvolvendo esse projeto para aprofundar meus conhecimentos em .NET e Angular, e aproveitar para praticar a integração entre frontend e backend.

A proposta é construir uma aplicação modular, escalável e adaptável a diferentes segmentos de e-commerce, buscando aplicar as melhores práticas de desenvolvimento.

O projeto possui interface em português, com foco na simplicidade, usabilidade e experiência do usuário. Estou desenvolvendo aos poucos conforme avanço nos estudos, colocando novos conceitos em prática.

---

## 🛠️ Tecnologias utilizadas

### Backend

- C# / .NET 9
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server 2022
- Redis
- StackExchange.Redis
- DotNetEnv
- Repository Pattern
- Specification Pattern

### Frontend

- Angular 21
- TypeScript
- Angular Material
- Angular Signals
- RxJS
- Tailwind CSS
- SCSS
- Nano ID

### Ferramentas

- Docker e Docker Compose
- Git e GitHub
- Postman
- Redis Explorer
- Visual Studio Code
- Entity Framework Core CLI

---

## ✅ Funcionalidades

### Catálogo de produtos

- Cadastro, consulta, atualização e exclusão de produtos pela API.
- Listagem de produtos com filtros, ordenação, busca e paginação.
- Página de detalhes dos produtos.

### Carrinho de compras

- Adição e remoção de produtos.
- Atualização de quantidades.
- Gerenciamento de estado com Angular Signals.
- Contador de itens atualizado automaticamente.
- Resumo do pedido e cálculo dos valores.
- Armazenamento e recuperação do carrinho utilizando Redis.

### Outros recursos

- Tratamento de erros e notificações.
- Páginas personalizadas de erro.
- Indicadores de carregamento.
- Configuração do ambiente com Docker Compose.
- Uso de variáveis de ambiente para proteger credenciais.

---

## 📁 Estrutura do projeto

```text
skinet-ecommerce/
│
├── backend/
│   ├── API/
│   ├── Core/
│   ├── Infrastructure/
│   └── skinet.sln
│
├── frontend/
│   └── client/
│       ├── public/
│       ├── src/
│       │   ├── app/
│       │   │   ├── core/
│       │   │   ├── features/
│       │   │   ├── layout/
│       │   │   └── shared/
│       │   └── environments/
│       ├── angular.json
│       └── package.json
│
├── docs/
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

O backend está organizado em três projetos (API, Core e Infrastructure), separando as responsabilidades da aplicação.

No frontend, a organização é feita por funcionalidades, serviços, componentes compartilhados e layout.

---

## 🚀 Como executar

### Pré-requisitos

- .NET SDK 9 ou SDK compatível.
- Node.js e npm compatíveis com Angular 21.
- Docker Desktop com Docker Compose.
- mkcert para configuração do HTTPS local.
- Entity Framework Core CLI (para gerenciamento manual de migrations).

### 1. Clone o repositório

```bash
git clone https://github.com/PamelaMBadermann/skinet-ecommerce.git
cd skinet-ecommerce
```

### 2. Configure as variáveis de ambiente

Na raiz do projeto, crie um arquivo `.env` utilizando o `.env.example` como referência.

```env
MSSQL_SA_PASSWORD=SUA_SENHA_SEGURA
SQL_VOLUME_NAME=skinet-sql-data-new
```

### 3. Inicie o SQL Server e o Redis

Certifique-se de que o Docker Desktop esteja em execução.

Caso o volume externo do SQL Server ainda não exista, crie-o com o mesmo nome definido no `.env`:

```bash
docker volume create skinet-sql-data-new
```

Se estiver utilizando um volume existente, mantenha a senha já configurada no SQL Server.

Na raiz do projeto, execute:

```bash
docker compose up -d
```

Para verificar os containers:

```bash
docker compose ps
```

| Serviço | Endereço |
|---|---|
| SQL Server | localhost:1433 |
| Redis | localhost:6379 |

### 4. Execute o backend

```bash
cd backend/API
dotnet restore
dotnet dev-certs https --trust
dotnet run
```

As migrations e os dados iniciais são aplicados automaticamente ao iniciar a API.

A API estará disponível em:

https://localhost:5001/api

### 5. Execute o frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend/client
npm install
```

Caso os certificados HTTPS locais ainda não tenham sido gerados:

```bash
mkdir ssl
mkcert -install
mkcert -key-file ssl/localhost-key.pem -cert-file ssl/localhost.pem localhost
```

Inicie a aplicação:

```bash
npm start
```

Acesse:

https://localhost:4200

---

Pronto, por enquanto é isso! 💜

O Skinet continua em desenvolvimento, sigo compartilhando as atualizações do projeto e meus aprendizados no LinkedIn. Acompanha por lá!

## 📬 Contato

- [LinkedIn](https://www.linkedin.com/in/pamelabadermann/)
- [GitHub](https://github.com/PamelaMBadermann)

---

**Pam Badermann | Software Engineer 💜**