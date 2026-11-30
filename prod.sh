#!/usr/bin/env bash
set -euo pipefail

echo "Starting Acquisition App in Production Mode"
echo "==========================================="

if [[ ! -f .env.production ]]; then
  if [[ -f .env.production.example ]]; then
    cp .env.production.example .env.production
    echo "Created .env.production — fill Neon Cloud DATABASE_URL, ARCJET_KEY, JWT_SECRET, then re-run."
  else
    echo "Error: .env.production not found."
  fi
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Error: Docker is not running. Start Docker Desktop and try again."
  exit 1
fi

echo "Building and starting production app (Neon Cloud only)..."
docker compose -f docker-compose.prod.yml --env-file .env.production up --build -d

echo "Applying migrations inside the app container..."
docker compose -f docker-compose.prod.yml --env-file .env.production exec app npm run db:migrate

echo ""
echo "Production is up"
echo "  App:  http://localhost:3000"
echo "  Logs: docker compose -f docker-compose.prod.yml --env-file .env.production logs -f"
echo "  Stop: docker compose -f docker-compose.prod.yml --env-file .env.production down"