# Gridlock Backend Development Guide

## 1. Local Setup

### Prerequisites
- Node.js `>= 20`
- PostgreSQL 16 + PostGIS 3.4 (via local install or Docker)

### Quick Start
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The backend runs on `http://localhost:4000` by default and starts cleanly even before PostgreSQL is running (reporting `database.status: "disconnected"` on `/api/v1/health`).

### Starting PostgreSQL + PostGIS

Option A — Docker Compose:
```bash
cd backend
docker compose up -d
psql "postgresql://gridlock:gridlock_dev@localhost:5432/gridlock" -f drizzle/0001_initial_postgis.sql
```

Option B — Local PostgreSQL:
```bash
createdb gridlock
psql gridlock -f drizzle/0001_initial_postgis.sql
```

### Verification Commands
```bash
cd backend
npm run typecheck   # Strict TypeScript check
npm run test        # Vitest API & validation tests
npm run build       # Compile TypeScript to dist/
```

## 2. How to Add Features in Your Module (Without Merge Conflicts)

Each developer works inside their assigned folder under `backend/src/modules/<your-module>/`:

1. **Define Zod schemas** in `src/schemas/<domain>.schema.ts` (never import Drizzle tables into schemas).
2. **Build repositories** inside your module (or `src/repositories/`) using `db` from `src/db/client.ts` and tables from `src/db/schema/index.ts`. Map DB rows to DTO interfaces from `src/types/index.ts`.
3. **Build business logic** in a service file (`<domain>.service.ts`) — keep route handlers thin!
4. **Replace the `NotImplementedError` placeholder** in your `*.routes.ts` file with your controller/service call and return responses using `sendSuccess(reply, data, statusCode)`.
5. **Throw typed errors** from `src/utils/errors.ts` (`NotFoundError`, `ValidationError`, `ConflictError`, `DatabaseError`) — `globalErrorHandler` formats all errors consistently.
6. **Add Vitest tests** in `backend/tests/<module>.test.ts` using `buildApp({ logger: false })` and `app.inject()`.

## 3. Starting Tasks by Developer

- **Developer 2 (Road Network & Mapping)**:
  - Own `src/modules/network/`.
  - Seed Hyderabad (HITEC City, Madhapur, Gachibowli) + Indian cities into `cities`, `roads`, and `intersections`.
  - Implement PostGIS `bbox` queries for `GET /api/v1/roads` and `GET /api/v1/intersections`.
- **Developer 3 (Projects, Scenarios & Interventions)**:
  - Own `src/modules/planning/`.
  - Implement full CRUD for `planning_projects`, `scenarios` (auto-creating a baseline scenario on project creation), and `interventions` (validating road/junction FK references).
- **Developer 4 (Traffic Simulation Engine)**:
  - Own `src/modules/simulation/`.
  - Implement `POST /api/v1/simulations`, IRC-106 PCU BPR equilibrium solver over the PostGIS road graph, and persist `simulation_results` linked to `simulationId` and `scenarioId`.
- **Developer 5 (Impact Assessment & Reporting)**:
  - Own `src/modules/reporting/`.
  - Compute baseline-vs-modified `ImpactAssessment` (`RoadImpact[]`, `JunctionImpact[]`, INR CAPEX, narrative findings) and implement `POST /api/v1/reports` (JSON/CSV/PDF exports).
