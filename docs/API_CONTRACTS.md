# Gridlock API v1 Contracts

Base prefix: `/api/v1`

## 1. Standard Response Envelope

### Success (`200`, `201`, `202`)
```json
{
  "success": true,
  "data": {},
  "meta": {
    "requestId": "req-1",
    "timestamp": "2026-12-12T05:00:00.000Z",
    "apiVersion": "v1",
    "pagination": {
      "total": 4,
      "limit": 25,
      "offset": 0
    }
  }
}
```

### Error (`400`, `404`, `409`, `501`, `503`, `500`)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      { "field": "cityId", "message": "cityId must be a valid UUID" }
    ]
  },
  "meta": {
    "requestId": "req-2",
    "timestamp": "2026-12-12T05:00:00.000Z",
    "apiVersion": "v1"
  }
}
```

## 2. Standard HTTP Status Codes

| Code | Meaning |
|---|---|
| `200 OK` | Synchronous read or update succeeded |
| `201 Created` | Resource created (`POST /projects`, `/scenarios`, `/interventions`, `/reports`) |
| `202 Accepted` | Async simulation run queued (`POST /simulations`) |
| `400 Bad Request` | Zod schema validation failure (`VALIDATION_ERROR`) |
| `404 Not Found` | Unknown route or missing entity (`NOT_FOUND` / `ROUTE_NOT_FOUND`) |
| `409 Conflict` | Duplicate project code, slug, or state conflict (`CONFLICT`) |
| `501 Not Implemented` | Scaffolded route awaiting assigned workstream developer (`NOT_IMPLEMENTED`) |
| `503 Service Unavailable` | PostgreSQL/PostGIS unreachable (`DATABASE_ERROR`) |

## 3. Route Groups & Ownership

| Route Group | Endpoints (Scaffolded) | Status | Owner |
|---|---|---|---|
| `/api/v1/health` | `GET /`, `GET /db` | **Implemented** | Dev 1 (Foundation) |
| `/api/v1/cities` | `GET /` (live catalog / PostGIS), `GET /:id` | **Foundational** | Dev 2 (Network) |
| `/api/v1/roads` | `GET /?cityId=&locality=&bbox=`, `GET /:id` | Validated placeholder | Dev 2 (Network) |
| `/api/v1/intersections` | `GET /?cityId=&locality=&bbox=`, `GET /:id` | Validated placeholder | Dev 2 (Network) |
| `/api/v1/projects` | `GET /`, `GET /:id`, `POST /` | Validated placeholder | Dev 3 (Planning) |
| `/api/v1/scenarios` | `GET /`, `POST /`, `GET /:id` | Validated placeholder | Dev 3 (Planning) |
| `/api/v1/interventions` | `GET /`, `POST /`, `DELETE /:id` | Validated placeholder | Dev 3 (Planning) |
| `/api/v1/simulations` | `GET /`, `POST /`, `GET /:id`, `GET /:id/results` | Validated placeholder | Dev 4 (Simulation) |
| `/api/v1/reports` | `GET /`, `POST /`, `GET /:id`, `GET /assessments/:id` | Validated placeholder | Dev 5 (Reporting) |

## 4. Shared TypeScript Contracts

All modules import shared types exclusively from `backend/src/types/index.ts` (never duplicate interfaces across modules):
- Network: `Road`, `Intersection`, `TrafficFlow`, `VehicleComposition`, `VehicleDemand`
- Simulation: `Intervention`, `Scenario`, `SimulationInput`, `SimulationResult`, `TrafficMetrics`, `RoadImpact`, `JunctionImpact`, `ImpactAssessment`
- Planning: `PlanningProject`, `PlanningReport`, `CitySummary`, `UserSummary`
