# Nubia — Organizador de Tarefas e Estudos

Aplicação full stack para estudantes organizarem tarefas escolares, trabalhos, provas e atividades, com arquitetura MVC no backend.

## Arquitetura MVC

- **Model:** `backend/src/models/` encapsula as consultas e gravações do Prisma/MySQL.
- **View:** `frontend/` contém as telas React que exibem os dados e recebem interações.
- **Controller:** `backend/src/controllers/` recebe as requisições HTTP, chama os serviços e devolve respostas JSON para a View.
- **Services:** `backend/src/services/` concentra regras de negócio e validações entre controllers e models.
- **Routes:** `backend/src/routes/` conecta endpoints, middleware e controllers.

Como a API é REST, o backend responde JSON em vez de renderizar templates. O frontend React é a camada de apresentação (View).

## Funcionalidades

- Cadastro, login, logout e autenticação JWT.
- CRUD completo de tarefas.
- Disciplina, prazo, prioridade e situação.
- Busca e filtros por situação e prioridade.
- Dashboard com indicadores de progresso.
- Limite de três tarefas em andamento por usuário.
- Controle para que cada usuário acesse apenas suas próprias tarefas.
- Biblioteca de matérias e upload autenticado de PDFs.
- Interface responsiva para computador e celular.

## Tecnologias

- Node.js e Express
- Prisma ORM **7.10.0**
- MySQL ou MariaDB
- JWT e bcrypt
- React e Vite
- Tailwind CSS **4.3.0**
- Axios, React Router e Lucide React

## Estrutura

```text
organizador-de-tarefas/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── config/          # Prisma e conexão MySQL
│       ├── controllers/     # Camada Controller MVC
│       ├── middlewares/     # Autenticação e erros
│       ├── models/          # Camada Model / acesso Prisma
│       ├── routes/          # Endpoints REST
│       ├── services/        # Regras de negócio
│       └── server.js
├── frontend/
│   └── src/
│       ├── components/      # Componentes reutilizáveis (View)
│       ├── context/         # Sessão de usuário
│       ├── pages/           # Telas React (View)
│       └── services/        # Cliente HTTP Axios
└── README.md
```

## Pré-requisitos

- Node.js 20 ou superior
- npm
- MySQL ou MariaDB

## Instalação

```bash
npm install --prefix backend
npm install --prefix frontend
```

## Configuração do banco

Crie o banco:

```sql
CREATE DATABASE organizae CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Na pasta `backend`, copie o arquivo de exemplo:

```bash
cd backend
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure o arquivo `.env`:

```env
PORT=3001
DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/organizae"
JWT_SECRET="uma-chave-longa-e-segura"
JWT_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:5173"
```

Gere o cliente e aplique as migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Executar

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

Acesse http://localhost:5173. A API fica em http://localhost:3001.

## Rotas da API

### Autenticação

- `POST /api/auth/cadastro` — cadastra usuário.
- `POST /api/auth/login` — autentica usuário e retorna JWT.
- `GET /api/auth/me` — retorna usuário autenticado.

### Tarefas

Todas as rotas exigem `Authorization: Bearer TOKEN`.

- `GET /api/tarefas` — lista tarefas do usuário.
- `POST /api/tarefas` — cria tarefa.
- `GET /api/tarefas/:id` — consulta uma tarefa própria.
- `PUT /api/tarefas/:id` — edita uma tarefa própria.
- `DELETE /api/tarefas/:id` — exclui uma tarefa própria.

Filtros disponíveis em `GET /api/tarefas`: `pesquisa`, `situacao` e `prioridade`.

Valores de situação: `PENDENTE`, `EM_ANDAMENTO`, `CONCLUIDA`.

Valores de prioridade: `BAIXA`, `MEDIA`, `ALTA`.

## Segurança

- Senhas armazenadas com bcrypt.
- JWT enviado pelo frontend no cabeçalho Authorization.
- Chaves secretas configuradas em `.env`.
- Middleware protege todas as rotas privadas.
- Consultas de tarefas filtradas pelo usuário autenticado.
