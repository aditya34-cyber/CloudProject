
# CloudProject
=======
# CollabFlow — Cloud-Native Team Collaboration Platform

[![CI](https://github.com/your-username/collabflow/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/collabflow/actions/workflows/ci.yml)
[![Docker](https://img.shields.io/badge/docker-ready-blue?logo=docker)](./Dockerfile)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A production-grade team collaboration platform built with the **MERN stack**, containerized with **Docker**, and shipped through a **GitHub Actions CI/CD pipeline** to a managed cloud host.

> Built to showcase end-to-end ownership: clean architecture, type-safe APIs, secure auth, observability, containerization, and automated deployment.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Monorepo Layout](#monorepo-layout)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Docker](#docker)
- [CI/CD Pipeline](#cicd-pipeline)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Deployment](#deployment)
- [Screenshots](#screenshots)

---

## Features

### Authentication & Authorization
- Email/password signup with **bcrypt** hashing (12 rounds)
- **JWT access tokens** (15 min) + **refresh tokens** (7 days, rotated)
- HTTP-only, Secure, SameSite cookies for refresh tokens
- Email verification flow
- Forgot password / reset password
- **Role-Based Access Control** — `ADMIN`, `MANAGER`, `MEMBER`, `GUEST`

### Collaboration
- Team **Workspaces** with member management
- **Tasks** — CRUD, assignment, priority, status, deadlines
- Threaded **comments** on tasks
- Real-time-ready **notifications**
- **File uploads** (S3-compatible)
- **Activity logs** for auditability
- **Dashboard analytics** (tasks by status, member load, throughput)
- Full-text **search**, **pagination**, and **filtering**

### Engineering
- Centralized error middleware with typed errors
- Request validation via **Zod** schemas
- Structured logging with **Winston** + HTTP logging with **Morgan**
- **Swagger / OpenAPI 3** docs at `/api/docs`
- Health checks at `/healthz` and `/readyz`
- Rate limiting, Helmet, CORS allow-list

---

## Tech Stack

| Layer            | Technology |
|------------------|------------|
| Frontend         | Next.js 14 (App Router), TypeScript, TailwindCSS, React Query, Zustand |
| Backend          | Node.js, Express, TypeScript |
| Database         | MongoDB Atlas, Mongoose |
| Auth             | JWT (access + refresh), bcrypt, HTTP-only cookies |
| Validation       | Zod |
| Docs             | Swagger / OpenAPI |
| Logging          | Winston, Morgan |
| Containerization | Docker (multi-stage), Docker Compose |
| CI/CD            | GitHub Actions → GHCR → Render/Railway |
| Hosting          | Render (API) + Vercel (web) + MongoDB Atlas |

---

## Architecture

```text
        ┌──────────────┐         ┌──────────────────┐
        │   Browser    │ ───────▶│  Next.js (Vercel)│
        └──────────────┘         └────────┬─────────┘
                                          │  HTTPS / JSON
                                          ▼
                                ┌──────────────────┐
                                │  Express API     │
                                │  (Render / ECS)  │
                                └────────┬─────────┘
                                         │
                  ┌──────────────────────┼──────────────────────┐
                  ▼                      ▼                      ▼
          ┌──────────────┐     ┌─────────────────┐     ┌────────────────┐
          │ MongoDB Atlas│     │   S3 / R2       │     │  SMTP (Resend) │
          │  (primary)   │     │  (file uploads) │     │ (verification) │
          └──────────────┘     └─────────────────┘     └────────────────┘

  CI/CD:  GitHub → Actions → Lint/Test/Build → Docker Image → GHCR → Render Deploy Hook
```

The backend follows a layered **Controller → Service → Repository → Model** architecture (SOLID, dependency-inversion friendly).

---

## Monorepo Layout

```
collabflow/
├── apps/
│   ├── api/                  # Express + TypeScript backend
│   │   ├── src/
│   │   │   ├── config/       # env, db, logger, swagger
│   │   │   ├── controllers/  # HTTP layer
│   │   │   ├── services/     # business logic
│   │   │   ├── repositories/ # data access
│   │   │   ├── models/       # Mongoose schemas
│   │   │   ├── middleware/   # auth, error, rate-limit
│   │   │   ├── routes/       # Express routers
│   │   │   ├── validators/   # Zod schemas
│   │   │   └── utils/
│   │   ├── Dockerfile
│   │   └── package.json
│   └── web/                  # Next.js 14 frontend
│       ├── src/
│       │   ├── app/          # App Router pages
│       │   ├── components/
│       │   ├── lib/          # api client, query client
│       │   └── store/        # Zustand stores
│       ├── Dockerfile
│       └── package.json
├── packages/
│   └── shared/               # Shared types / Zod schemas
├── .github/workflows/
│   ├── ci.yml
│   └── cd.yml
├── docker-compose.yml        # production-like local stack
├── docker-compose.dev.yml    # hot-reload dev stack
├── docs/
│   ├── ARCHITECTURE.md
│   ├── ER_DIAGRAM.md
│   ├── DEPLOYMENT.md
│   └── ENVIRONMENT.md
└── README.md
```

---

## Database Schema

See [`docs/ER_DIAGRAM.md`](./docs/ER_DIAGRAM.md) for the full ER diagram.

Core collections: `users`, `workspaces`, `memberships`, `tasks`, `comments`, `notifications`, `activity_logs`, `files`.

---

## Getting Started

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- A MongoDB Atlas connection string (or use the bundled Mongo container)

### Run with Docker (recommended)

```bash
git clone https://github.com/your-username/collabflow.git
cd collabflow
cp .env.example .env
docker compose -f docker-compose.dev.yml up --build
```

- Web → http://localhost:3000
- API → http://localhost:4000
- Swagger → http://localhost:4000/api/docs
- Mongo → mongodb://localhost:27017

### Run manually

```bash
# in apps/api
npm install && npm run dev

# in apps/web
npm install && npm run dev
```

---

## Environment Variables

See [`docs/ENVIRONMENT.md`](./docs/ENVIRONMENT.md). Minimum set:

```env
NODE_ENV=development
PORT=4000
MONGO_URI=mongodb://mongo:27017/collabflow
JWT_ACCESS_SECRET=change-me
JWT_REFRESH_SECRET=change-me-too
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d
CORS_ORIGIN=http://localhost:3000
```

---

## Docker

- **Multi-stage** `Dockerfile` for both `api` and `web` — small final image, non-root user, healthcheck.
- `docker-compose.yml` → production-like stack (api + web + mongo + nginx).
- `docker-compose.dev.yml` → bind-mounted source for hot reload.

```bash
# Build & run prod-like stack
docker compose up --build -d

# Tail logs
docker compose logs -f api
```

---

## CI/CD Pipeline

**`.github/workflows/ci.yml`** runs on every PR:
1. Checkout + cache `node_modules`
2. Install, lint (ESLint), typecheck (`tsc --noEmit`)
3. Run unit tests (Jest)
4. Build Docker image (no push)

**`.github/workflows/cd.yml`** runs on push to `main`:
1. Build & tag image with commit SHA
2. Push to **GitHub Container Registry (GHCR)**
3. Trigger Render deploy hook

---

## API Documentation

Interactive Swagger UI is auto-generated from JSDoc + Zod schemas:

```
GET http://localhost:4000/api/docs
```

Sample endpoints:

| Method | Path                          | Auth          | Description           |
|--------|-------------------------------|---------------|-----------------------|
| POST   | `/api/v1/auth/signup`         | public        | Create account        |
| POST   | `/api/v1/auth/login`          | public        | Login + set cookies   |
| POST   | `/api/v1/auth/refresh`        | refresh cookie| Rotate access token   |
| GET    | `/api/v1/workspaces`          | bearer        | List my workspaces    |
| POST   | `/api/v1/workspaces/:id/tasks`| MANAGER+      | Create task           |
| GET    | `/api/v1/tasks?status=OPEN`   | bearer        | Filter + paginate     |

---

## Security

- `helmet()` with CSP
- `express-rate-limit` (100 req / 15 min per IP on `/auth/*`)
- bcrypt password hashing (12 rounds)
- JWT short-lived access + rotated refresh
- Refresh tokens stored HTTP-only, Secure, SameSite=Strict
- Zod validation on every request body, params, query
- CORS allow-list (no wildcard in prod)
- RBAC middleware enforced per route
- Mongoose strict schema + sanitized queries

---

## Deployment

See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md). TL;DR:

- **Web**: Vercel (auto-deploy from `main`)
- **API**: Render Web Service running the GHCR image
- **DB**: MongoDB Atlas (M0 free tier)
- **Files**: Cloudflare R2 bucket
- **Secrets**: managed in Render dashboard + GitHub Actions secrets

---

## Screenshots

> _Add screenshots of: signup, dashboard, task board, swagger UI, GitHub Actions green run, Render deploy._

---

## License

MIT © 2025 Aditya
