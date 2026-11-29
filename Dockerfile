# syntax=docker/dockerfile:1

# --- Dependencies (production) ---
FROM node:22-bookworm-slim AS deps
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# --- Dependencies (including devDeps for local watch mode) ---
FROM node:22-bookworm-slim AS deps-dev
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

# --- Development image (Neon Local via docker-compose.dev.yml) ---
FROM node:22-bookworm-slim AS development
WORKDIR /app

ENV NODE_ENV=development

COPY --from=deps-dev /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY src ./src
COPY drizzle ./drizzle
COPY drizzle.config.js ./

EXPOSE 3000
CMD ["npm", "run", "dev"]

# --- Production image (Neon Cloud DATABASE_URL; no Neon Local) ---
FROM node:22-bookworm-slim AS production
WORKDIR /app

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
