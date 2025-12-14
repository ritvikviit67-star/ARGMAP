FROM node:20-alpine AS build

WORKDIR /repo
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable && corepack prepare pnpm@9.15.2 --activate

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY config ./config
COPY apps/backend/package.json apps/backend/package.json

RUN pnpm install --frozen-lockfile --filter @apps/backend...

COPY apps/backend ./apps/backend

RUN pnpm --filter @apps/backend build

FROM node:20-alpine

WORKDIR /repo
ENV NODE_ENV=production
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable && corepack prepare pnpm@9.15.2 --activate

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY config ./config
COPY apps/backend/package.json apps/backend/package.json

RUN pnpm install --frozen-lockfile --prod --filter @apps/backend...

COPY --from=build /repo/apps/backend/dist ./apps/backend/dist

EXPOSE 4000
CMD ["node", "apps/backend/dist/index.js"]
