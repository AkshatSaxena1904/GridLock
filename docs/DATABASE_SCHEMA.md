# Gridlock Database Schema (PostgreSQL + PostGIS)

All tables live in `backend/src/db/schema/` (Drizzle ORM) with an executable bootstrap migration at `backend/drizzle/0001_initial_postgis.sql`.

## Design Rules

- **Primary Keys**: UUID (`uuid().defaultRandom().primaryKey()` / `gen_random_uuid()`).
- **Timestamps**: `created_at` and `updated_at` (`TIMESTAMPTZ`, defaulting to `NOW()`).
- **Spatial CRS**: WGS84 (`EPSG:4326`) for all PostGIS geometries, indexed with `USING GIST`.
- **Indian Mobility Modeling**: `roads.base_composition` stores IRC-106 mixed vehicle percentages (`twoWheelerPct`, `carPct`, `autoRickshawPct`, `busPct`, `truckPct`) plus hourly `cyclistPph` and `pedestrianPph`.

## Entity Relationship Overview

```text
users (1) ──< (N) planning_projects
cities (1) ──< (N) roads
cities (1) ──< (N) intersections
cities (1) ──< (N) planning_projects
planning_projects (1) ──< (N) scenarios
scenarios (1) ──< (N) interventions ──> (0..1) roads / intersections
scenarios (1) ──< (N) simulations ──< (N) simulation_results
simulations (1) ──< (N) impact_assessments ──< (N) planning_reports
```

## Foundational Tables (11 Models)

| Table | Schema File | Key Columns & Spatial Types |
|---|---|---|
| `users` | `schema/core.ts` | `id`, `email` (unique), `full_name`, `role`, `agency` |
| `cities` | `schema/core.ts` | `id`, `slug` (unique), `name`, `state`, `authority_label`, `center_point geometry(Point,4326)`, `boundary geometry(Polygon,4326)`, `mapped_road_segments` |
| `roads` | `schema/core.ts` | `id`, `city_id` (FK), `osm_way_id`, `name`, `locality`, `road_type`, `lanes`, `carriageway_width_m`, `footpath_width_m`, `geometry geometry(LineString,4326)`, `base_composition` (JSONB) |
| `intersections` | `schema/core.ts` | `id`, `city_id` (FK), `osm_node_id`, `name`, `locality`, `junction_type`, `geometry geometry(Point,4326)`, `signal_timing` (JSONB) |
| `planning_projects` | `schema/planning.ts` | `id`, `code` (unique, e.g. `HYD-2026-014`), `name`, `city_id` (FK), `owner_id` (FK), `locality`, `authority`, `status`, `review_stage`, `tags` (JSONB) |
| `scenarios` | `schema/planning.ts` | `id`, `project_id` (FK), `name`, `description`, `is_baseline`, `is_active`, `created_by_id` (FK) |
| `interventions` | `schema/planning.ts` | `id`, `scenario_id` (FK), `target_type`, `road_id` (FK), `intersection_id` (FK), `type`, `label`, `enabled`, `estimated_cost_inr_lakhs`, `config` (JSONB) |
| `simulations` | `schema/simulations.ts` | `id`, `project_id` (FK), `scenario_id` (FK), `engine_version`, `status`, `progress`, `current_phase`, `time_of_day_minutes`, `input_config` (JSONB) |
| `simulation_results` | `schema/simulations.ts` | `id`, `simulation_id` (FK), `scenario_id` (FK), `time_of_day_minutes`, `road_flows` (JSONB), `aggregate_metrics` (JSONB), `hourly_series` (JSONB) |
| `impact_assessments` | `schema/simulations.ts` | `id`, `simulation_id` (FK), `scenario_id` (FK), `baseline_metrics`, `modified_metrics`, `road_impacts`, `junction_impacts`, `estimated_capex_inr_crore` |
| `planning_reports` | `schema/simulations.ts` | `id`, `project_id` (FK), `assessment_id` (FK), `generated_by_id` (FK), `title`, `format`, `summary`, `payload` (JSONB), `storage_url` |

## Working with PostGIS in Drizzle

- **Reading**: Select `sql<string>\`ST_AsGeoJSON(${roads.geometry})\`` and `JSON.parse()` into `GeoJsonLineString` / `GeoJsonPoint` DTOs (see `src/repositories/city.repository.ts`).
- **Writing**: Insert via `sql\`ST_SetSRID(ST_GeomFromGeoJSON(${JSON.stringify(geojson)}), 4326)\``.
- **Bounding-Box Queries**: Filter with `sql\`ST_Intersects(${roads.geometry}, ST_MakeEnvelope(${minLng}, ${minLat}, ${maxLng}, ${maxLat}, 4326))\``.
