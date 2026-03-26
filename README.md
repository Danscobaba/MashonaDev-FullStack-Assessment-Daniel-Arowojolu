# Mashona Logistics Assessment

Mashona Logistics is a full-stack logistics dashboard built for the MashonaDev Full Stack Developer technical assessment. The project demonstrates how the supplied frontend design can be connected to a clean, production-style backend with real authentication and protected business data.

## Assessment scope covered

- UI implementation based on the provided design direction
- Functional sign-up and login flows
- Protected dashboard experience after authentication
- API-backed dashboard data for overview cards, company growth, and shipment details
- PostgreSQL-backed persistence with Docker for local database setup

## Tech stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend

- Node.js
- Express.js
- Knex.js
- PostgreSQL
- JWT authentication
- Zod validation
- Helmet and CORS

## Repository structure

```text
.
├── backend/             # Express API, auth, database, migrations, seeds
│   └── docker-compose.yml
└── frontend/            # React app, auth screens, dashboard UI, API clients
```

## API routes

### Public

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/health`

### Protected

- `GET /api/v1/auth/me`
- `GET /api/v1/dashboard`

## Running the project

### 1. Start PostgreSQL

From the backend directory:

```bash
cd backend
docker compose up -d
```

### 2. Start the backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Backend base URL:

```text
http://localhost:4000/api/v1
```

Database host port:

```text
localhost:5434
```

### 3. Start the frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Demo account

After seeding the database:

- Email: `daniel@mashona.com`
- Password: `Password@123`

## Authentication flow

1. Users can register from the sign-up page.
2. The backend hashes the password and creates starter dashboard records.
3. The frontend stores the JWT session locally.
4. Protected frontend routes only allow authenticated users into the dashboard.
5. On reload, the frontend verifies the stored token through `/auth/me`.

## Notes for reviewers

- Dashboard data is served from the backend, not local mock state.
- Route protection exists on both the frontend and backend.
- The codebase is organized by feature on the frontend and by module on the backend for maintainability.
