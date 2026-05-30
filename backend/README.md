# ATLASHC Backend

Production-ready backend skeleton for the ATLASHC platform.

## Stack

- Node.js + TypeScript
- Express
- PostgreSQL + Prisma ORM
- JWT auth with refresh tokens and RBAC
- Helmet, CORS, rate limiting, Zod validation

## Architecture

Clean Architecture with a Service / Repository split per feature module:

```
src/
  config/        # env + prisma client
  middlewares/   # auth, validation, rate limit, error handling
  modules/       # feature modules (auth, users, projects, artists, releases, media)
    <feature>/
      *.controller.ts   # HTTP layer
      *.service.ts      # business logic
      *.repository.ts   # data access (where present)
      *.routes.ts       # route wiring
      *.validation.ts   # zod schemas (where present)
  routes/        # api router aggregation
  utils/         # jwt, password, async handler, AppError
  app.ts         # express app factory
  server.ts      # bootstrap + graceful shutdown
prisma/
  schema.prisma  # data model
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your env file:

   ```bash
   cp .env.example .env
   ```

3. Generate the Prisma client and run the first migration:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

The server listens on `http://localhost:4000` by default. Health check: `GET /health`.

## API Overview

| Resource  | Base path        | Notes                              |
| --------- | ---------------- | ---------------------------------- |
| Auth      | `/api/auth`      | register, login, refresh, logout   |
| Users     | `/api/users`     | admin/team management              |
| Projects  | `/api/projects`  | public read, team/admin write      |
| Artists   | `/api/artists`   | public read, team/admin write      |
| Releases  | `/api/releases`  | public read, team/admin write      |
| Media     | `/api/media`     | public read, team/admin write      |

### Roles

- `ADMIN` - full access
- `TEAM` - create/update content
- `VIEWER` - read-only

## Scripts

- `npm run dev` - start with hot reload
- `npm run build` - compile TypeScript to `dist/`
- `npm start` - run compiled output
- `npm run prisma:migrate` - create/apply dev migrations
- `npm run prisma:deploy` - apply migrations in production
