#!/usr/bin/env bash
set -euo pipefail

MODE="${1:-dev}"   # usage: ./docker.sh dev | ./docker.sh prod

if [[ "$MODE" == "dev" ]]; then
  if [[ ! -f .env.development ]]; then
    cp .env.development.example .env.development
    echo "Created .env.development — fill NEON_API_KEY, NEON_PROJECT_ID, PARENT_BRANCH_ID, ARCJET_KEY, JWT_SECRET, then re-run."
    exit 1
  fi

  docker compose -f docker-compose.dev.yml --env-file .env.development up --build -d
  docker compose -f docker-compose.dev.yml --env-file .env.development exec app npm run db:migrate
  echo "Dev up: http://localhost:3000  health: http://localhost:3000/health"
  echo "Stop with: docker compose -f docker-compose.dev.yml --env-file .env.development down"

elif [[ "$MODE" == "prod" ]]; then
  if [[ ! -f .env.production ]]; then
    cp .env.production.example .env.production
    echo "Created .env.production — fill Neon Cloud DATABASE_URL, ARCJET_KEY, JWT_SECRET, then re-run."
    exit 1
  fi

  docker compose -f docker-compose.prod.yml --env-file .env.production up --build -d
  echo "Prod up (detached). Logs: docker compose -f docker-compose.prod.yml --env-file .env.production logs -f"
  echo "Stop with: docker compose -f docker-compose.prod.yml --env-file .env.production down"

else
  echo "Usage: $0 [dev|prod]"
  exit 1
fi
