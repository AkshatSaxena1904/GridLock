import type { Coordinate, Road, Intersection, BusRoute, TrafficMetrics } from './traffic';

export type ModificationType =
  | 'bus_lane'
  | 'road_closure'
  | 'signal_timing'
  | 'speed_limit';

export interface BusLaneConfig {
  direction: 'inbound' | 'outbound' | 'bidirectional';
  enforcement: 'dedicated_24h' | 'peak_only';
  lanesConverted: 1 | 2;
}

export interface RoadClosureConfig {
  closureType: 'full_pedestrian' | 'emergency_only' | 'peak_hours';
  allowTransit: boolean;
  detourCorridorNote: string;
}

export interface SignalTimingConfig {
  cycleLengthSec: number;
  greenSplitPercent: number;
  transitSignalPriority: boolean;
}

export interface SpeedLimitConfig {
  newSpeedLimitKmh: number;
  trafficCalming: boolean;
}

export type ModificationConfig =
  | { type: 'bus_lane'; params: BusLaneConfig }
  | { type: 'road_closure'; params: RoadClosureConfig }
  | { type: 'signal_timing'; params: SignalTimingConfig }
  | { type: 'speed_limit'; params: SpeedLimitConfig };

export interface ScenarioModification {
  id: string;
  targetType: 'road' | 'intersection';
  targetId: string;
  targetName: string;
  type: ModificationType;
  label: string;
  summary: string;
  enabled: boolean;
  createdAt: string;
  createdBy: string;
  config: ModificationConfig;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  isBaseline: boolean;
  modifications: ScenarioModification[];
  createdAt: string;
  updatedAt: string;
  cachedMetrics?: TrafficMetrics;
}

export type SimulationStatus = 'ready' | 'in_progress' | 'running' | 'completed' | 'draft';

export interface CollaboratorPresence {
  id: string;
  name: string;
  initials: string;
  role: string;
  color: string;
  online: boolean;
  selectedTargetId?: string;
}

export interface CityNetwork {
  cityId: string;
  cityName: string;
  state: string;
  country: string;
  availability: 'Available' | 'Sample Network';
  center: Coordinate;
  zoom: number;
  pitch: number;
  bearing: number;
  bounds: [Coordinate, Coordinate];
  /** Mock count of mapped road segments until live Overpass OSM sync is connected */
  totalRoadsMapped: number;
  roads: Road[];
  intersections: Intersection[];
  busRoutes: BusRoute[];
  /** Subtle ambient background road segments for richer GIS context */
  contextSegments: Coordinate[][];
  waterPolygons?: Coordinate[][];
}

export interface Simulation {
  id: string;
  name: string;
  description: string;
  /** Short intervention headline shown in compact Overview rows */
  interventionSummary: string;
  cityId: string;
  cityName: string;
  locality: string;
  regionLabel: string;
  owner: string;
  ownerRole: string;
  /** Formatted in Indian DD MMM YYYY convention */
  lastModified: string;
  status: SimulationStatus;
  scenarioCount: number;
  activeScenarioId: string;
  scenarios: Scenario[];
  collaborators: CollaboratorPresence[];
  tags: string[];
}

export type ActivePage =
  | 'overview'
  | 'simulations'
  | 'explore'
  | 'analytics'
  | 'settings';

export type ScenarioViewMode = 'baseline' | 'modified';

export interface SimulationRunState {
  status: 'idle' | 'running' | 'paused' | 'completed';
  progress: number; // 0 to 100
  currentPhase: string;
  timeOfDayMinutes: number; // 360 (06:00) to 1320 (22:00)
  lastRunAt: string | null;
  elapsedMs: number;
}
