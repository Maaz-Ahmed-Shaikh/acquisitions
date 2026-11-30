#!/usr/bin/env bash
set -euo pipefail

echo "Starting Acquisition App in Development Mode"
echo "============================================"

if [[ ! -f .env.development ]]; then
  if [[ -f .env.development.example ]]; then
    cp .env.development.example .env.development
    echo "Created .env.development from example — fill NEON_API_KEY, NEON_PROJECT_ID, PARENT_BRANCH_ID, ARCJET_KEY, JWT_SECRET, then re-run."
  else
    echo "Error: .env.development not found."
  fi
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Error: Docker is not running. Start Docker Desktop and try again."
  exit 1
fi

mkdir -p .neon_local
if [[ -f .gitignore ]] && ! grep -q '.neon_local/' .gitignore; then
  echo '.neon_local/' >> .gitignore
fi

echo "Building and starting Neon Local + app..."
docker compose -f docker-compose.dev.yml --env-file .env.development up --build -d

echo "Waiting for containers..."
sleep 5

echo "Applying migrations..."
docker compose -f docker-compose.dev.yml --env-file .env.development exec app npm run db:migrate

echo ""
echo "Dev is up"
echo "  App:      http://localhost:3000"
echo "  Health:   http://localhost:3000/health"
echo "  DB (host): postgres://neon:npg@localhost:5432/neondb?sslmode=require"
echo ""
echo "Logs:  docker compose -f docker-compose.dev.yml --env-file .env.development logs -f"
echo "Stop:  docker compose -f docker-compose.dev.yml --env-file .env.development down"