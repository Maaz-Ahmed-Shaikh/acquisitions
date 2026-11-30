# Docker & Neon Local

This app uses `@neondatabase/serverless` with Drizzle. **Development** talks to Neon through the [Neon Local](https://neon.com/docs/local/neon-local) Docker proxy (ephemeral branches). **Production** uses a real Neon Cloud `DATABASE_URL` (`*.neon.tech`) with no proxy.

## How `DATABASE_URL` switches

| Environment | Compose file              | Env file                      | `DATABASE_URL`                                                 | Neon Local?                 |
| ----------- | ------------------------- | ----------------------------- | -------------------------------------------------------------- | --------------------------- |
| Development | `docker-compose.dev.yml`  | `.env.development`            | `postgres://neon:npg@neon-local:5432/<dbname>?sslmode=require` | Yes (`USE_NEON_LOCAL=true`) |
| Production  | `docker-compose.prod.yml` | `.env.production` or host env | Neon Cloud URL (`*.neon.tech`)                                 | No (`USE_NEON_LOCAL=false`) |

In development, `src/config/database.js` sets `neonConfig.fetchEndpoint`, `useSecureWebSocket=false`, and `poolQueryViaFetch=true` **only** when `USE_NEON_LOCAL=true`. Production leaves the serverless driver on its default Neon Cloud behavior.

```
Dev:  App ──HTTP──► neon-local:5432 ──proxy──► ephemeral Neon branch
Prod: App ────────────────────────────HTTP/WS──► Neon Cloud (*.neon.tech)
```

---

## Prerequisites

- Docker and Docker Compose v2
- A [Neon](https://console.neon.tech) project (API key, project ID, parent branch ID)
- An [Arcjet](https://arcjet.com) key (used by auth security middleware)

---

## Development (Neon Local)

1. Copy the example env and fill in Neon + app secrets:

   ```bash
   cp .env.development.example .env.development
   ```

   Required Neon Local vars:

   - `NEON_API_KEY` — Neon API key
   - `NEON_PROJECT_ID` — Neon project ID
   - `PARENT_BRANCH_ID` — parent branch; Neon Local creates an **ephemeral** branch from it and **deletes** it when the `neon-local` container stops
   - `DATABASE_URL` — must use the compose service hostname, e.g.  
     `postgres://neon:npg@neon-local:5432/neondb?sslmode=require`
   - `USE_NEON_LOCAL=true`

2. Start Neon Local + the app:

   ```bash
   docker compose -f docker-compose.dev.yml --env-file .env.development up --build
   ```

3. App: [http://localhost:3000](http://localhost:3000) · Health: [http://localhost:3000/health](http://localhost:3000/health)

4. Apply migrations against the ephemeral branch (from the host, with the same `DATABASE_URL` pointing at `localhost` if you published port `5432`, or exec into the app container):

   ```bash
   docker compose -f docker-compose.dev.yml --env-file .env.development exec app npm run db:migrate
   ```

   For host-side tools connecting to the published Neon Local port, use  
   `postgres://neon:npg@localhost:5432/neondb?sslmode=require` and set  
   `USE_NEON_LOCAL=true` with `NEON_LOCAL_HOST=localhost`.

Stop (ephemeral branch is removed with the container):

```bash
docker compose -f docker-compose.dev.yml --env-file .env.development down
```

`.neon_local/` is gitignored. This compose setup does **not** persist branch metadata across stops, so each `up` gets a fresh ephemeral branch from `PARENT_BRANCH_ID`.

---

## Production (Neon Cloud only)

Production runs **only the Node app**. The database is serverless Neon Cloud — there is no `neon-local` service.

1. Copy the example (or inject secrets via your orchestrator):

   ```bash
   cp .env.production.example .env.production
   ```

   Set a real Neon Cloud URL, for example:

   ```text
   DATABASE_URL=postgresql://USER:PASSWORD@ep-xxxxx.region.aws.neon.tech/neondb?sslmode=require
   USE_NEON_LOCAL=false
   ```

   Also set `JWT_SECRET` and `ARCJET_KEY`. Never commit `.env.production`.

2. Build and run:

   ```bash
   docker compose -f docker-compose.prod.yml --env-file .env.production up --build -d
   ```

Secrets are supplied only through environment variables / `env_file` — nothing sensitive is baked into the image.

---

## Images & scripts

| File                      | Role                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `Dockerfile`              | Multi-stage: `development` (`npm run dev`) and `production` (`npm start`)                                                             |
| `docker-compose.dev.yml`  | `app` + `neon-local`                                                                                                                  |
| `docker-compose.prod.yml` | `app` only                                                                                                                            |
| `docker.sh`               | One-command helper: `./docker.sh dev` or `./docker.sh prod` (creates env from example on first run, then compose up + migrate in dev) |

`package.json` scripts:

- `npm run dev` — watch mode (development image)
- `npm start` — production entry (`node src/index.js`)

---

## Quick reference

```bash
# Shortcut (preferred)
./docker.sh dev    # Neon Local + app + migrate
./docker.sh prod   # app → Neon Cloud

# Or compose directly
# Dev (Neon Local + app)
cp .env.development.example .env.development   # edit secrets
docker compose -f docker-compose.dev.yml --env-file .env.development up --build

# Prod (app → Neon Cloud)
cp .env.production.example .env.production     # edit secrets
docker compose -f docker-compose.prod.yml --env-file .env.production up --build -d
```
