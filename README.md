# Workspace scaffold (monorepo)

Production-ready monorepo skeleton for:

- `apps/frontend`: React + Vite (TypeScript)
- `apps/backend`: Node.js + Express (TypeScript)
- `services/ai`: FastAPI (Python)
- MongoDB via Docker Compose

## Prerequisites

- Node.js 20+
- pnpm (via Corepack)
- Docker + Docker Compose
- Python 3.12+ (for local AI development)

## Quickstart

### 1) Install dependencies

```bash
corepack enable
pnpm install
```

### 2) Run locally (without Docker)

```bash
pnpm --filter @apps/backend dev
pnpm --filter @apps/frontend dev
```

AI service (optional):

```bash
python -m venv services/ai/.venv
source services/ai/.venv/bin/activate
pip install -r services/ai/requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3) Run the full stack with Docker

```bash
docker compose up --build
```

Services:

- Frontend: http://localhost:3000
- Backend: http://localhost:4000/health
- AI: http://localhost:8000/health
- MongoDB: mongodb://localhost:27017

## Workspace commands

- `pnpm lint` – lint all Node/TS packages
- `pnpm typecheck` – strict TypeScript checks
- `pnpm test` – unit tests
- `pnpm build` – production builds

## Documentation

- `docs/architecture.md` – high-level architecture and runtime topology
- `docs/environment.md` – environment variable management and examples

## Contribution workflow

- Conventional Commits are enforced via `commitlint`.
- `husky` + `lint-staged` run on pre-commit.

Useful commands:

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm test
```
