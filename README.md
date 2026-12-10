
# 🛒 Skinet E-commerce

![.NET](https://img.shields.io/badge/.NET-9-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-2022-CC2927?style=flat-square)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

🚧 **Projeto em desenvolvimento**

O Skinet é um projeto de estudos de um e-commerce de maquiagem Full Stack, desenvolvido com **C#, .NET 9, Angular 21, SQL Server e Redis**.

Estou utilizando esse projeto para praticar o desenvolvimento de APIs REST com ASP.NET Core, trabalhar com Entity Framework Core e aprofundar meus conhecimentos em Angular.

Além de implementar as funcionalidades de um e-commerce, também estou aproveitando para estudar padrões de projeto, gerenciamento de estado, organização de código e integração entre frontend e backend.

O desenvolvimento está acontecendo aos poucos, conforme avanço nos estudos e coloco novos conceitos em prática.

---

## 🎯 Objetivos

- Aprofundar meus conhecimentos em C# e ASP.NET Core.
- Desenvolver e consumir APIs REST.
- Trabalhar com Entity Framework Core e SQL Server.
- Praticar os padrões Repository e Specification.
- Explorar o Redis para armazenamento temporário de dados.
- Trabalhar com containers utilizando Docker Compose.
- Desenvolver o frontend utilizando Angular 21.
- Estudar reatividade e gerenciamento de estado com Angular Signals.
- Aprender mais sobre organização de código e boas práticas.
- Implementar autenticação e outras funcionalidades de um e-commerce.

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
- Tailwind CSS
- SCSS
- RxJS
- Nano ID

### Ferramentas

- Docker
- Docker Compose
- Git e GitHub
- Postman
- Redis Explorer
- Visual Studio Code
- Entity Framework Core CLI

---

## ✅ O que já foi desenvolvido

### Backend

#### Catálogo de produtos

- CRUD de produtos.
- Consulta de produtos por ID.
- Listagem de marcas e tipos de produtos.
- Filtros por marcas e tipos.
- Ordenação por nome e preço.
- Paginação e busca de produtos.
- Implementação dos padrões Repository e Specification.
- Persistência dos dados utilizando Entity Framework Core e SQL Server.
- Migrations e inserção de dados iniciais (seed).

#### Carrinho de compras

- Configuração do Redis utilizando Docker Compose.
- Integração do Redis com .NET 9 através da biblioteca StackExchange.Redis.
- Criação do serviço de gerenciamento do carrinho.
- Endpoints de consulta, criação, atualização e exclusão do carrinho.
- Armazenamento dos carrinhos no formato chave-valor.
- Configuração de expiração automática dos carrinhos (TTL de 30 dias).
- Testes dos endpoints utilizando Postman.

#### Configuração e organização

- Organização do backend em três projetos: API, Core e Infrastructure.
- Tratamento de exceções utilizando middleware.
- Configuração do CORS para integração com o frontend.
- Gerenciamento das credenciais do banco de dados através de variáveis de ambiente.
- Configuração do SQL Server e Redis utilizando Docker Compose.

### Frontend

#### Catálogo de produtos

- Integração com a API de produtos.
- Listagem de produtos utilizando componentes reutilizáveis.
- Filtros por marcas e tipos.
- Ordenação por nome e preço.
- Paginação utilizando Angular Material.
- Busca de produtos.
- Página de detalhes dos produtos.

#### Interface e navegação

- Configuração do Angular Material e Tailwind CSS.
- Criação de uma identidade visual própria para o projeto.
- Personalização dos componentes e do tema da aplicação.
- Interface em português.
- Configuração de rotas e navegação entre páginas.
- Header fixo no topo da aplicação.

#### Tratamento de erros e requisições

- HTTP Interceptor para tratamento de erros da API.
- Notificações utilizando Snackbar.
- Tratamento de erros de validação.
- Página de erro 404 (Not Found).
- Página de erro interno do servidor.
- HTTP Interceptor para gerenciamento do estado de carregamento.
- Barra de progresso durante as requisições.

#### Carrinho de compras (em desenvolvimento)

- Criação dos componentes e modelos do carrinho.
- Criação do CartService.
- Integração do serviço com a API do carrinho.
- Geração de identificadores utilizando Nano ID.
- Gerenciamento de estado utilizando Angular Signals.
- Implementação da lógica de adição de produtos ao carrinho.

---

## 🗄️ Armazenamento de dados

O projeto utiliza duas tecnologias de armazenamento, cada uma com uma finalidade diferente.

### SQL Server

Responsável pelo armazenamento dos dados persistentes da aplicação, como os produtos do catálogo.

A comunicação com o banco de dados é realizada através do Entity Framework Core.

### Redis

Responsável pelo armazenamento temporário dos carrinhos de compras, utilizando uma estrutura de chave-valor.

Os carrinhos são armazenados em formato JSON e possuem um tempo de expiração (TTL) de 30 dias.

Ambos os serviços são executados em containers e gerenciados através do Docker Compose.

---

## 🚧 Próximos passos

- Finalizar a integração do carrinho de compras com o frontend.
- Implementar a atualização de quantidades e remoção de produtos do carrinho.
- Implementar autenticação e autorização de usuários.
- Desenvolver as funcionalidades de cadastro e login.
- Implementar o processo de checkout.
- Integrar um serviço de pagamentos.
- Desenvolver o gerenciamento de pedidos.
- Melhorar a responsividade da aplicação.
- Aprimorar a experiência do usuário.

---

## 📁 Estrutura do projeto

O projeto está dividido em backend e frontend.

```text
skinet-ecommerce/
│
├── backend/
│   ├── API/
│   │   ├── Controllers/
│   │   ├── DTOs/
│   │   ├── Middleware/
│   │   ├── RequestHelpers/
│   │   ├── appsettings.json
│   │   └── Program.cs
│   │
│   ├── Core/
│   │   ├── Entities/
│   │   ├── Interfaces/
│   │   └── Specification/
│   │
│   ├── Infrastructure/
│   │   ├── Config/
│   │   ├── Data/
│   │   ├── Migrations/
│   │   └── Services/
│   │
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
│       │   ├── environments/
│       │   ├── styles.scss
│       │   └── tailwind.css
│       │
│       ├── angular.json
│       └── package.json
│
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

No backend, separei o código em três projetos para organizar melhor a API, as entidades, os serviços e o acesso aos dados.

No frontend, estou seguindo uma estrutura com pastas para as funcionalidades, serviços, componentes compartilhados e layout da aplicação.

---

## 🚀 Como executar

### Pré-requisitos

- .NET SDK 9 ou SDK compatível.
- Node.js e npm compatíveis com Angular 21.
- Docker Desktop com Docker Compose.
- Entity Framework Core CLI.
- mkcert para configuração dos certificados HTTPS locais.

### 1. Clone o repositório

```bash
git clone https://github.com/PamelaMBadermann/skinet-ecommerce.git
cd skinet-ecommerce
```

### 2. Configure as variáveis de ambiente

Na raiz do projeto, crie um arquivo `.env` utilizando o arquivo `.env.example` como referência.

Configure as seguintes variáveis:

```env
MSSQL_SA_PASSWORD=SUA_SENHA_SEGURA
SQL_VOLUME_NAME=skinet-sql-data-new
```

A senha deve atender aos requisitos de segurança do SQL Server.

O arquivo `.env` não deve ser versionado, pois contém informações sensíveis.

### 3. Inicie o SQL Server e o Redis

Certifique-se de que o Docker Desktop esteja em execução.

Como o projeto utiliza um volume externo para o SQL Server, caso ele ainda não exista, crie-o utilizando o mesmo nome definido no arquivo `.env`:

```bash
docker volume create skinet-sql-data-new
```

Na raiz do repositório, execute:

```bash
docker compose up -d
```

Para verificar se os containers estão em execução:

```bash
docker compose ps
```

Os serviços estarão disponíveis nas seguintes portas:

| Serviço | Endereço |
|---------|----------|
| SQL Server | localhost:1433 |
| Redis | localhost:6379 |

### 4. Execute o backend

Na raiz do repositório, execute:

```bash
cd backend/API
dotnet restore
dotnet run
```

As migrations e os dados iniciais são aplicados automaticamente ao iniciar a API.

Caso seja necessário instalar a ferramenta do Entity Framework Core:

```bash
dotnet tool install --global dotnet-ef --version "9.*"
```

Para confiar no certificado HTTPS de desenvolvimento do .NET:

```bash
dotnet dev-certs https --trust
```

A API estará disponível em:

https://localhost:5001/api

### 5. Execute o frontend

Em outro terminal, a partir da raiz do repositório:

```bash
cd frontend/client
npm install
```

Caso os certificados HTTPS locais ainda não tenham sido gerados, utilize o mkcert:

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

A aplicação Angular estará disponível em:

https://localhost:4200

### 6. Encerre os containers

Para encerrar os serviços, execute na raiz do projeto:

```bash
docker compose down
```

Os dados armazenados nos volumes serão preservados.

**Observação:** o projeto ainda está em desenvolvimento, então nem todas as funcionalidades do e-commerce estão disponíveis.

---

## 📚 Sobre o projeto

O Skinet faz parte dos meus estudos e da minha evolução como desenvolvedora Full Stack.

A ideia é ir construindo um e-commerce completo enquanto pratico tecnologias que já conheço e aprendo novos conceitos, principalmente relacionados ao .NET e ao Angular.

Também estou utilizando o projeto para melhorar minha organização de código, desenvolver minha capacidade de resolução de problemas e entender melhor como as diferentes partes de uma aplicação trabalham juntas.

---

## 📬 Contato

- [LinkedIn](https://www.linkedin.com/in/pamelabadermann/)
- [GitHub](https://github.com/PamelaMBadermann)

---

**Pam Badermann Software Engineer. 💜**
