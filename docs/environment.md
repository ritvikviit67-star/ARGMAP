# Environment management

This repo uses `.env.example` files as canonical documentation of required configuration.

## Files

- `apps/frontend/.env.example` – Vite runtime configuration **at build time**
- `apps/backend/.env.example` – API configuration
- `services/ai/.env.example` – AI service configuration

> Do not commit real secrets. Create local `.env` files as needed.

## Recommended workflow

1. Copy the example file and fill in values:

```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
cp services/ai/.env.example services/ai/.env
```

2. Local (non-Docker) development

- Frontend loads `.env` via Vite.
- Backend loads `.env` via `dotenv`.
- AI service can use `python-dotenv`.

3. Docker Compose

Compose sets safe defaults for all services. Override by setting environment variables in your shell or by adding a root `.env` file consumed by Compose.

## Variables (high level)

### Frontend

- `VITE_API_URL`: Base URL used by the UI to call backend.

### Backend

- `PORT`: HTTP port
- `MONGODB_URI`: Mongo connection string
- `AI_BASE_URL`: URL of the AI service
- `LOG_LEVEL`: `error|warn|info|debug`

### AI service

- `PORT`: HTTP port
- `LOG_LEVEL`: `DEBUG|INFO|WARNING|ERROR`
