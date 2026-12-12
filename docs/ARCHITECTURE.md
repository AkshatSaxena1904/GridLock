# Gridlock Backend Architecture

## 1. Overview

Gridlock is a B2G urban traffic planning and decision-support platform designed for Indian municipal corporations, traffic authorities (GHMC, HMDA, BBMP/DULT, BMC/MMRDA, NDMC/UTTIPEC), and urban mobility consultants.

The repository uses a clean two-folder layout:

```text
gridlock/
├── frontend/   # React 19 + TypeScript + Vite + Tailwind + MapLibre GL JS + deck.gl + Zustand
├── backend/    # Node.js + TypeScript + Fastify + PostgreSQL + PostGIS + Drizzle ORM + Zod
└── docs/       # Shared team architecture, schema, API contracts & development guides
```

## 2. Technology Choices

| Layer | Technology | Rationale |
|---|---|---|
| HTTP Framework | **Fastify v5** | High throughput, native TypeScript support, clean plugin encapsulation for independent developer modules, and `app.inject()` for fast zero-port testing. |
| Database | **PostgreSQL 16 + PostGIS 3.4** | Relational integrity for B2G projects/reviews combined with native spatial geometries (`LINESTRING`, `POINT`, `POLYGON` in EPSG:4326) and `GIST` spatial indexing. |
| ORM | **Drizzle ORM** | Chosen over Prisma because Drizzle natively supports custom PostGIS `geometry` types (`src/db/postgis.ts`), zero-overhead SQL expressions (`ST_AsGeoJSON`, `ST_MakeEnvelope`, `ST_Intersects`), pure TypeScript schemas, and no heavy Rust query-engine binary. |
| Validation | **Zod** | Single source of truth for runtime request validation and inferred API DTO types (`src/schemas/`). |
| Logging | **Pino** | Structured JSON logging in production with automatic secret redaction, pretty-printed in development (`src/config/logger.ts`). |
| Testing | **Vitest** | Fast TypeScript ESM test runner matching the frontend Vite ecosystem. |

## 3. Layered Request Lifecycle

```text
HTTP Request -> Fastify (Helmet, CORS, Request ID)
             -> Module Route (src/modules/*/*.routes.ts)
             -> Zod Validation (src/schemas/*)
             -> Controller (src/controllers/*)
             -> Service (src/services/*)
             -> Repository (src/repositories/* via Drizzle + PostGIS)
             -> Standardized Response Envelope (src/utils/response.ts)
             -> Global Error Handler (src/middleware/errorHandler.ts)
```

## 4. Parallel Team Module Ownership (5 Developers)

Each workstream owns a distinct module directory and route prefix to eliminate merge conflicts:

| Developer / Workstream | Primary Ownership | Route Prefix(es) |
|---|---|---|
| **Dev 1: Foundation & Integration** | `app.ts`, `server.ts`, `config/`, `db/client.ts`, `middleware/`, `utils/`, `types/`, `modules/health/` | `/api/v1/health` |
| **Dev 2: Road Network & Mapping** | `modules/network/`, `repositories/city.repository.ts`, OSM Overpass importer, PostGIS spatial queries | `/api/v1/cities`, `/api/v1/roads`, `/api/v1/intersections` |
| **Dev 3: Projects, Scenarios & Interventions** | `modules/planning/`, planning services/repositories, review workflow | `/api/v1/projects`, `/api/v1/scenarios`, `/api/v1/interventions` |
| **Dev 4: Traffic Simulation Engine** | `modules/simulation/`, IRC-106 PCU equilibrium solver (TypeScript or Rust/WASM worker), async job queue | `/api/v1/simulations` |
| **Dev 5: Impact Assessment & Reporting** | `modules/reporting/`, baseline-vs-modified assessment builder, DPR JSON/CSV/PDF report generator | `/api/v1/reports` |

## 5. Future Extensibility

- **Simulation Workers**: `simulations` table already stores `status`, `progress`, `currentPhase`, and `inputConfig` so Dev 4 can plug in Redis/BullMQ and a Rust/WASM BPR solver without schema breaking changes.
- **Real-Time Collaboration**: A Yjs WebSocket gateway can be attached as an additional Fastify plugin (`modules/collaboration/`) using existing `planning_projects` UUIDs as room IDs.
- **Government Auth / RBAC**: A Fastify `preHandler` auth hook can be registered per module route plugin once Clerk/Supabase/SSO is introduced.
