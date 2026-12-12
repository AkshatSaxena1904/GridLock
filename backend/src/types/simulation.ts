import type {
  LevelOfService,
  RoadType,
  TrafficFlow,
  VehicleDemand,
} from './network.js';

export type InterventionType =
  | 'bus_lane'
  | 'bus_signal_priority'
  | 'road_closure'
  | 'signal_timing'
  | 'speed_limit'
  | 'footpath_improvement'
  | 'junction_redesign'
  | 'road_widening'
  | 'one_way_conversion'
  | 'parking_restriction'
  | 'two_wheeler_auto_bay';

export type ScenarioStatus = 'draft' | 'ready' | 'simulated' | 'archived';

export type DirectionType =
  | 'inbound'
  | 'outbound'
  | 'bidirectional'
  | 'northbound'
  | 'southbound'
  | 'eastbound'
  | 'westbound';

export interface BusLaneInterventionConfig {
  roadId: string;
  direction: DirectionType;
  lanesAffected: number;
  laneAllocation: 'curbside' | 'median' | 'dedicated_24h' | 'peak_only';
  enabled: boolean;
}

export interface RoadClosureInterventionConfig {
  roadId: string;
  direction?: DirectionType;
  closureStatus: 'full_closure' | 'partial_closure' | 'pedestrian_only' | 'peak_hours';
  reason?: string;
}

export interface OneWayInterventionConfig {
  roadId: string;
  newDirection: Exclude<DirectionType, 'bidirectional'>;
  previousDirection?: DirectionType;
}

export interface SignalPhaseConfig {
  phaseName: string;
  approachIds: string[];
  greenDurationSec: number;
  yellowDurationSec: number;
  redDurationSec: number;
}

export interface SignalTimingInterventionConfig {
  intersectionId: string;
  phases: SignalPhaseConfig[];
  greenDurationSec: number;
  yellowDurationSec: number;
  redDurationSec: number;
  transitSignalPriority?: boolean;
}

export type InterventionConfig =
  | BusLaneInterventionConfig
  | RoadClosureInterventionConfig
  | OneWayInterventionConfig
  | SignalTimingInterventionConfig
  | Record<string, unknown>;

export interface Intervention {
  id: string;
  scenarioId: string;
  targetType: 'road' | 'intersection';
  roadId: string | null;
  intersectionId: string | null;
  targetName: string;
  type: InterventionType;
  label: string;
  summary: string;
  enabled: boolean;
  estimatedCostInrLakhs: number;
  config: InterventionConfig;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Scenario {
  id: string;
  projectId: string;
  name: string;
  description: string;
  isBaseline: boolean;
  isActive: boolean;
  status: ScenarioStatus;
  version: number;
  interventions: Intervention[];
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

export type SimulationStatus =
  | 'queued'
  | 'running'
  | 'paused'
  | 'completed'
  | 'failed';

export interface SimulationInput {
  projectId: string;
  scenarioId: string;
  scenarioVersion: number;
  cityId: string;
  timeOfDayMinutes: number; // IST minutes from midnight (e.g., 570 = 09:30 IST)
  horizonStartMinutes?: number;
  horizonEndMinutes?: number;
  demandProfile?: VehicleDemand;
  interventions: Intervention[];
  options?: {
    maxIterations?: number;
    convergenceTolerance?: number;
    includeHourlySweep?: boolean;
  };
}

export interface TrafficMetrics {
  avgTravelTimeMin: number;
  avgVehicleSpeedKmh: number;
  twoWheelerAvgSpeedKmh: number;
  totalThroughputVph: number;
  totalThroughputPcuHr: number;
  congestionIndex: number; // 0 - 100
  publicTransportTravelTimeMin: number;
  pedestrianSafetyScore: number; // 0 - 100
  avgIntersectionDelaySec: number;
  congestedRoadKm: number;
  co2EmissionsKgPerHr: number;
}

export interface HourlyTrafficPoint {
  hour: string;
  hourIndex: number;
  baselineVolume: number;
  modifiedVolume: number;
  baselineSpeed: number;
  modifiedSpeed: number;
  baselineTransitTime: number;
  modifiedTransitTime: number;
}

export interface SimulationResult {
  id: string;
  simulationId: string;
  scenarioId: string;
  timeOfDayMinutes: number;
  roadFlows: Record<string, TrafficFlow>;
  aggregateMetrics: TrafficMetrics;
  hourlySeries: HourlyTrafficPoint[];
  createdAt: string;
}

export interface RoadImpact {
  roadId: string;
  roadName: string;
  locality: string;
  roadType: RoadType;
  baselineVolume: number;
  modifiedVolume: number;
  baselinePcu: number;
  modifiedPcu: number;
  baselineSpeed: number;
  modifiedSpeed: number;
  baselineCongestion: number;
  modifiedCongestion: number;
  levelOfService: LevelOfService;
  deltaTravelTimePct: number;
  impactType: 'positive' | 'negative' | 'mixed' | 'neutral';
  reason: string;
}

export interface JunctionImpact {
  intersectionId: string;
  intersectionName: string;
  locality: string;
  baselineDelaySec: number;
  modifiedDelaySec: number;
  baselineQueueMeters: number;
  modifiedQueueMeters: number;
  pedestrianWaitDeltaPct: number;
  impactType: 'positive' | 'negative' | 'mixed' | 'neutral';
  reason: string;
}

export interface ImpactAssessment {
  id: string;
  simulationId: string;
  scenarioId: string;
  baselineMetrics: TrafficMetrics;
  modifiedMetrics: TrafficMetrics;
  roadImpacts: RoadImpact[];
  junctionImpacts: JunctionImpact[];
  positiveFindings: string[];
  spilloverRisks: string[];
  recommendedMitigations: string[];
  estimatedCapexInrCrore: number;
  createdAt: string;
  updatedAt: string;
}
