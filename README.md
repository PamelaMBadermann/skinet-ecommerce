
# 🛒 Skinet E-commerce

![.NET](https://img.shields.io/badge/.NET-9-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-2022-CC2927?style=flat-square)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

🚧 **Projeto em desenvolvimento**

O Skinet é um projeto de estudos de um e-commerce de maquiagem Full Stack, desenvolvido com **C#, .NET 9, Angular 21, SQL Server e Redis**.

A ideia é construir um e-commerce completo enquanto aprofundo meus conhecimentos em desenvolvimento de APIs REST, padrões de projeto, gerenciamento de estado e integração entre frontend e backend.

O projeto possui uma identidade visual própria e interface em português. Seu desenvolvimento acontece aos poucos, conforme avanço nos estudos e coloco novos conceitos em prática.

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

- CRUD de produtos através da API REST.
- Listagem e consulta de produtos por ID.
- Filtros por marcas e tipos.
- Ordenação por nome e preço.
- Busca e paginação de produtos.
- Página de detalhes dos produtos.

### Carrinho de compras

- Adição e remoção de produtos.
- Atualização de quantidades no carrinho e na página de detalhes do produto.
- Gerenciamento de estado utilizando Angular Signals.
- Atualização reativa do contador de itens no header.
- Cálculo dos totais e resumo do pedido.
- Persistência e recuperação do carrinho ao iniciar a aplicação.
- Armazenamento no Redis com expiração automática (TTL de 30 dias).

### Recursos gerais

- Persistência de produtos com SQL Server e Entity Framework Core.
- Migrations e inserção de dados iniciais (seed).
- Tratamento de erros da API com middleware e HTTP Interceptors.
- Notificações utilizando Snackbar.
- Páginas personalizadas de erro.
- Indicadores de carregamento durante as requisições.
- Gerenciamento de credenciais através de variáveis de ambiente.
- Configuração do SQL Server e Redis com Docker Compose.

---

## 🚧 Próximos passos

- [x] Desenvolvimento da API de produtos.
- [x] Desenvolvimento do catálogo de produtos.
- [x] Integração entre frontend e backend.
- [x] Implementação do carrinho de compras com Redis.
- [x] Gerenciamento de estado com Angular Signals.
- [ ] Autenticação e autorização de usuários.
- [ ] Cadastro e login.
- [ ] Finalização do checkout.
- [ ] Integração com serviço de pagamentos.
- [ ] Gerenciamento de pedidos.
- [ ] Melhorias na responsividade e experiência do usuário.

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

A senha deve atender aos requisitos de segurança do SQL Server.

O arquivo `.env` não deve ser versionado.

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

Caso seja necessário instalar o Entity Framework Core CLI:

```bash
dotnet tool install --global dotnet-ef --version "9.*"
```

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

Os certificados são locais e não devem ser versionados.

Inicie a aplicação:

```bash
npm start
```

Acesse:

https://localhost:4200

### 6. Encerre os containers

Na raiz do projeto:

```bash
docker compose down
```

Os dados armazenados nos volumes serão preservados.

---

## 📬 Contato

- [LinkedIn](https://www.linkedin.com/in/pamelabadermann/)
- [GitHub](https://github.com/PamelaMBadermann)

---

**Pam Badermann | Software Engineer 💜**