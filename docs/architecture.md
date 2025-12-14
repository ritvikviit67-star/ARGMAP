# Architecture

## Services

### Frontend (`apps/frontend`)

- **Stack**: React + Vite + TypeScript
- **Responsibilities**:
  - Presents the UI
  - Calls backend APIs via `VITE_API_URL`

### Backend (`apps/backend`)

- **Stack**: Node.js (Express) + TypeScript
- **Responsibilities**:
  - API gateway for product features
  - Owns integration with MongoDB
  - Calls AI service via internal network (compose) using `AI_BASE_URL`

### AI service (`services/ai`)

- **Stack**: FastAPI + Uvicorn
- **Responsibilities**:
  - Model inference endpoints (placeholder scaffold)
  - Health endpoint for orchestration

### MongoDB

- Used as the primary persistence layer for the backend.

## Runtime topology (Docker Compose)

- Services communicate over an isolated Docker network (`app-net`).
- Internal DNS names match compose service names:
  - backend → `mongodb:27017`
  - backend → `ai:8000`
  - frontend (nginx) → `backend:4000` (reverse-proxied under `/api/*`)

Each service exposes a `GET /health` endpoint used for health checks.

## Environments

- **Local dev**: run Node services with `pnpm dev`; run AI service with `uvicorn --reload`.
- **Containerized**: use `docker compose up --build`.
- **CI**: GitHub Actions installs deps, runs lint/typecheck/tests, builds artifacts, and validates Docker builds.

## Logging

- Backend uses Winston JSON logging (see `apps/backend/src/logger.ts`).
- AI uses structured logging via Python `logging` + `structlog` (see `services/ai/app/logging_config.py`).

All logs are designed to be container-friendly (stdout/stderr) and suitable for aggregation.
