# InterPol

## Overview
Fullstack application with:

- Frontend: Next.js
- Backend: Express.js

## Getting started

### Backend
cd backend
npm install
npm run dev

### Frontend
cd frontend
npm install
npm run dev

### Ports
Frontend: http://localhost:3000
Backend: http://localhost:3001

## Testing

Three layers, each independently runnable.

### Backend (unit + integration)
```
cd backend
npm run test               # unit + integration
npm run test:unit          # fast, no Docker
npm run test:integration   # spins up Postgres via Testcontainers (Docker required)
npm run test:watch
npm run test:coverage
```

### E2E
```
cd e2e
npm install
npx playwright install chromium    # one-time, ~120MB
npm test                           # auto-starts both dev servers
npm run test:ui                    # interactive Playwright UI
npm run test:headed                # see the browser
npm run report                     # open last HTML report
```

Postgres must be running before E2E:
```
docker compose -f docker/docker-compose.yml up -d
```