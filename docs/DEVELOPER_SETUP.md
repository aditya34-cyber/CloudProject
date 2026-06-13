# Developer Setup

## Prereqs
- Node 20+
- Docker + Docker Compose
- Git

## First run
```bash
git clone https://github.com/your-username/collabflow.git
cd collabflow
cp .env.example .env
docker compose -f docker-compose.dev.yml up --build
```

- Web: http://localhost:3000
- API: http://localhost:4000
- Swagger: http://localhost:4000/api/docs

## Day-to-day
- API hot reload via `tsx watch`
- Web hot reload via `next dev`
- Mongo data persists in the `mongo_data` Docker volume

## Common commands
```bash
# API
cd apps/api
npm run dev
npm run typecheck
npm test

# Web
cd apps/web
npm run dev
npm run lint
```

## Branching
- `main` → protected, auto-deploys
- `feat/*`, `fix/*` → open PR → CI must pass before merge
