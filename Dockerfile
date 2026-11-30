# syntax=docker/dockerfile:1

# --- Shared base ---
FROM node:22-bookworm-slim AS base
WORKDIR /app

# --- Dependencies (production) ---
FROM base AS deps

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# --- Dependencies (including devDeps for local watch mode) ---
FROM base AS deps-dev

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

# --- Development image (Neon Local via docker-compose.dev.yml) ---
FROM base AS development

ENV NODE_ENV=development

COPY --from=deps-dev /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY src ./src
COPY drizzle ./drizzle
COPY drizzle.config.js ./

EXPOSE 3000
CMD ["npm", "run", "dev"]

# --- Production image (Neon Cloud DATABASE_URL; no Neon Local) ---
FROM base AS production

ENV NODE_ENV=production

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nodejs

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY src ./src
COPY drizzle ./drizzle
COPY drizzle.config.js ./

USER nodejs
EXPOSE 3000
CMD ["npm", "start"]
