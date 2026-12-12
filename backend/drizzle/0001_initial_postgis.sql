-- Gridlock Initial PostgreSQL + PostGIS Foundation Schema
-- Run via: psql "$DATABASE_URL" -f drizzle/0001_initial_postgis.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  role VARCHAR(48) NOT NULL DEFAULT 'planner',
  agency VARCHAR(160) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(80) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  state VARCHAR(120) NOT NULL,
  country VARCHAR(80) NOT NULL DEFAULT 'India',
  authority_label VARCHAR(200) NOT NULL,
  availability VARCHAR(32) NOT NULL DEFAULT 'available',
  center_point geometry(Point, 4326) NOT NULL,
  boundary geometry(Polygon, 4326),
  default_zoom DOUBLE PRECISION NOT NULL DEFAULT 13.5,
  mapped_road_segments INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cities_center_gist ON cities USING GIST (center_point);

CREATE TABLE IF NOT EXISTS roads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id UUID NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
  osm_way_id VARCHAR(64) NOT NULL,
  name VARCHAR(240) NOT NULL,
  locality VARCHAR(160) NOT NULL,
  road_type VARCHAR(48) NOT NULL DEFAULT 'arterial',
  lanes INTEGER NOT NULL DEFAULT 4,
  carriageway_width_m DOUBLE PRECISION NOT NULL DEFAULT 14,
  footpath_width_m DOUBLE PRECISION NOT NULL DEFAULT 1.8,
  speed_limit_kmh INTEGER NOT NULL DEFAULT 45,
  length_meters DOUBLE PRECISION NOT NULL DEFAULT 1000,
  geometry geometry(LineString, 4326) NOT NULL,
  base_volume_vph INTEGER NOT NULL DEFAULT 1500,
  base_speed_kmh DOUBLE PRECISION NOT NULL DEFAULT 24,
  base_congestion_score DOUBLE PRECISION NOT NULL DEFAULT 0.6,
  base_composition JSONB NOT NULL,
  has_bus_route BOOLEAN NOT NULL DEFAULT FALSE,
  has_metro_alignment BOOLEAN NOT NULL DEFAULT FALSE,
  bus_ridership_daily INTEGER NOT NULL DEFAULT 0,
  one_way BOOLEAN NOT NULL DEFAULT FALSE,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_roads_city_id ON roads (city_id);
CREATE INDEX IF NOT EXISTS idx_roads_osm_way_id ON roads (osm_way_id);
CREATE INDEX IF NOT EXISTS idx_roads_geom_gist ON roads USING GIST (geometry);

CREATE TABLE IF NOT EXISTS intersections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id UUID NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
  osm_node_id VARCHAR(64) NOT NULL,
  name VARCHAR(240) NOT NULL,
  locality VARCHAR(160) NOT NULL,
  junction_type VARCHAR(48) NOT NULL DEFAULT 'signalized',
  geometry geometry(Point, 4326) NOT NULL,
  connected_road_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  has_traffic_signal BOOLEAN NOT NULL DEFAULT TRUE,
  signal_timing JSONB NOT NULL,
  avg_delay_sec DOUBLE PRECISION NOT NULL DEFAULT 45,
  queue_length_meters DOUBLE PRECISION NOT NULL DEFAULT 150,
  pedestrian_volume_pph INTEGER NOT NULL DEFAULT 2000,
  has_pedestrian_crossing BOOLEAN NOT NULL DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_intersections_city_id ON intersections (city_id);
CREATE INDEX IF NOT EXISTS idx_intersections_osm_node_id ON intersections (osm_node_id);
CREATE INDEX IF NOT EXISTS idx_intersections_geom_gist ON intersections USING GIST (geometry);

CREATE TABLE IF NOT EXISTS planning_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(48) NOT NULL UNIQUE,
  name VARCHAR(240) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  intervention_summary VARCHAR(280) NOT NULL DEFAULT '',
  city_id UUID NOT NULL REFERENCES cities(id) ON DELETE RESTRICT,
  owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
  locality VARCHAR(180) NOT NULL,
  authority VARCHAR(220) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'draft',
  review_stage VARCHAR(40) NOT NULL DEFAULT 'draft',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_planning_projects_city_id ON planning_projects (city_id);
CREATE INDEX IF NOT EXISTS idx_planning_projects_review_stage ON planning_projects (review_stage);

CREATE TABLE IF NOT EXISTS scenarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES planning_projects(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  is_baseline BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  created_by_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_scenarios_project_id ON scenarios (project_id);

CREATE TABLE IF NOT EXISTS interventions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scenario_id UUID NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
  target_type VARCHAR(24) NOT NULL,
  road_id UUID REFERENCES roads(id) ON DELETE SET NULL,
  intersection_id UUID REFERENCES intersections(id) ON DELETE SET NULL,
  target_name VARCHAR(240) NOT NULL,
  type VARCHAR(48) NOT NULL,
  label VARCHAR(180) NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  estimated_cost_inr_lakhs DOUBLE PRECISION NOT NULL DEFAULT 0,
  config JSONB NOT NULL,
  created_by_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_interventions_scenario_id ON interventions (scenario_id);
CREATE INDEX IF NOT EXISTS idx_interventions_road_id ON interventions (road_id);
CREATE INDEX IF NOT EXISTS idx_interventions_intersection_id ON interventions (intersection_id);

CREATE TABLE IF NOT EXISTS simulations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES planning_projects(id) ON DELETE CASCADE,
  scenario_id UUID NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
  triggered_by_id UUID REFERENCES users(id) ON DELETE SET NULL,
  engine_version VARCHAR(80) NOT NULL DEFAULT 'gridlock-bpr-v0.1',
  status VARCHAR(32) NOT NULL DEFAULT 'queued',
  progress INTEGER NOT NULL DEFAULT 0,
  current_phase VARCHAR(200) NOT NULL DEFAULT 'Queued',
  time_of_day_minutes INTEGER NOT NULL DEFAULT 570,
  input_config JSONB,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  elapsed_ms INTEGER,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_simulations_project_id ON simulations (project_id);
CREATE INDEX IF NOT EXISTS idx_simulations_scenario_id ON simulations (scenario_id);
CREATE INDEX IF NOT EXISTS idx_simulations_status ON simulations (status);

CREATE TABLE IF NOT EXISTS simulation_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  simulation_id UUID NOT NULL REFERENCES simulations(id) ON DELETE CASCADE,
  scenario_id UUID NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
  time_of_day_minutes INTEGER NOT NULL DEFAULT 570,
  road_flows JSONB NOT NULL,
  aggregate_metrics JSONB NOT NULL,
  hourly_series JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_simulation_results_simulation_id ON simulation_results (simulation_id);
CREATE INDEX IF NOT EXISTS idx_simulation_results_scenario_id ON simulation_results (scenario_id);

CREATE TABLE IF NOT EXISTS impact_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  simulation_id UUID NOT NULL REFERENCES simulations(id) ON DELETE CASCADE,
  scenario_id UUID NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
  baseline_metrics JSONB NOT NULL,
  modified_metrics JSONB NOT NULL,
  road_impacts JSONB NOT NULL DEFAULT '[]'::jsonb,
  junction_impacts JSONB NOT NULL DEFAULT '[]'::jsonb,
  positive_findings JSONB NOT NULL DEFAULT '[]'::jsonb,
  spillover_risks JSONB NOT NULL DEFAULT '[]'::jsonb,
  recommended_mitigations JSONB NOT NULL DEFAULT '[]'::jsonb,
  estimated_capex_inr_crore DOUBLE PRECISION NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_impact_assessments_simulation_id ON impact_assessments (simulation_id);
CREATE INDEX IF NOT EXISTS idx_impact_assessments_scenario_id ON impact_assessments (scenario_id);

CREATE TABLE IF NOT EXISTS planning_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES planning_projects(id) ON DELETE CASCADE,
  assessment_id UUID REFERENCES impact_assessments(id) ON DELETE SET NULL,
  generated_by_id UUID REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(240) NOT NULL,
  format VARCHAR(24) NOT NULL DEFAULT 'json',
  summary TEXT NOT NULL DEFAULT '',
  payload JSONB,
  storage_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_planning_reports_project_id ON planning_reports (project_id);
CREATE INDEX IF NOT EXISTS idx_planning_reports_assessment_id ON planning_reports (assessment_id);
