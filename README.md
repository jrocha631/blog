# Blog Starter

Monorepo starter for a blog application with:

- Spring Boot + Java backend (`backend`)
- React + TypeScript frontend (`frontend`)
- MySQL via Docker Compose (`infra`)

## Project Structure

```text
blog/
  backend/    Spring Boot API, JWT auth, Flyway migrations, JPA entities
  frontend/   React + Vite app with auth flow and posts screens
  infra/      Local infrastructure (MySQL docker-compose)
```

## Implemented Foundations

- Authentication and authorization with JWT (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`)
- Blog post CRUD endpoints (`/api/posts`)
- Flyway migration for `users` and `posts` tables
- Basic frontend pages for register/login/list/create/edit/delete posts

## Prerequisites

- Java 21+
- Maven 3.9+
- Node.js 20+
- Docker (for MySQL)

## Quick Start

1) Start MySQL

```bash
cd /Users/johnrocha/projects/blog/infra
docker compose up -d
```

2) Run backend

```bash
cd /Users/johnrocha/projects/blog/backend
mvn spring-boot:run
```

3) Run frontend

```bash
cd /Users/johnrocha/projects/blog/frontend
npm install
npm run dev
```

Frontend default URL: `http://localhost:5173`

Backend default URL: `http://localhost:8080`

## One-Command Dev Run

Use the root `Makefile` to start DB + backend + frontend together:

```bash
cd /Users/johnrocha/projects/blog
make dev
```

Other useful targets:

```bash
cd /Users/johnrocha/projects/blog
make db-up
make db-down
make test-backend
make build-frontend
```

## Environment

- Copy `backend/.env.example` into your preferred environment loader (or export vars manually).
- Copy `frontend/.env.example` to `frontend/.env` if you need to override the API URL.

## Initial API Surface

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (requires Bearer token)
- `GET /api/posts`
- `GET /api/posts/{id}`
- `POST /api/posts` (requires Bearer token)
- `PUT /api/posts/{id}` (requires post author)
- `DELETE /api/posts/{id}` (requires post author)

## Integration Tests

Backend integration tests for auth and post CRUD live in `backend/src/test/java/com/blog/integration`.
