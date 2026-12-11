export type RoadType =
  | 'arterial'
  | 'ring_road'
  | 'boulevard'
  | 'flyover'
  | 'collector'
  | 'transit_corridor'
  | 'local';

export type CongestionLevel = 'low' | 'medium' | 'high' | 'severe' | 'closed';

export type LevelOfService = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type Coordinate = [number, number]; // [lng, lat]

export type VehicleCategory =
  | 'two_wheeler'
  | 'car'
  | 'auto_rickshaw'
  | 'bus'
  | 'truck'
  | 'pedestrian'
  | 'cyclist';

/**
 * Indian mixed-traffic modal composition on a road segment.
 * Motorised shares sum to ~100%; cyclists and pedestrians tracked in persons/hr.
 */
export interface VehicleComposition {
  twoWheelerPct: number;
  carPct: number;
  autoRickshawPct: number;
  busPct: number;
  truckPct: number;
  cyclistPph: number;
  pedestrianPph: number;
}

export interface Road {
  id: string;
  osmWayId: string;
  name: string;
  /** Locality / neighbourhood name (e.g., HITEC City, Madhapur, Gachibowli) */
  locality: string;
  district: string;
  roadType: RoadType;
  lanes: number;
  carriagewayWidthM: number;
  footpathWidthM: number;
  speedLimitKmh: number;
  lengthMeters: number;
  coordinates: Coordinate[];
  /** Baseline traffic volume in vehicles per hour */
  baseVolumeVph: number;
  /** Baseline average vehicle speed in km/h */
  baseSpeedKmh: number;
  /** Baseline congestion ratio (0.0 to 1.0+) */
  baseCongestionScore: number;
  /** Indian mixed-traffic composition */
  baseComposition: VehicleComposition;
  hasBusRoute: boolean;
  hasMetroAlignment?: boolean;
  busRouteIds: string[];
  busRidershipDaily: number;
  spilloverRoadIds: string[];
  oneWay?: boolean;
}

export interface SignalTiming {
  cycleLengthSec: number;
  greenSplitPercent: number;
  transitSignalPriority: boolean;
  pedestrianPhaseSec: number;
}

export type JunctionType = 'signalized' | 'roundabout' | 'grade_separated' | 'unsignalized';

export interface Intersection {
  id: string;
  osmNodeId: string;
  name: string;
  locality: string;
  junctionType: JunctionType;
  coordinates: Coordinate;
  connectedRoadIds: string[];
  hasTrafficSignal: boolean;
  signalTiming: SignalTiming;
  avgDelaySec: number;
  queueLengthVehicles: number;
  queueLengthMeters: number;
  pedestrianVolumePph: number;
  hasPedestrianCrossing: boolean;
}

export interface BusRoute {
  id: string;
  code: string;
  name: string;
  frequencyMin: number;
  avgSpeedKmh: number;
  dailyRidership: number;
  roadIds: string[];
}

/** Computed traffic flow telemetry on a road segment (IRC PCU-aware) */
export interface TrafficFlow {
  roadId: string;
  timeOfDayMinutes: number;
  volumeVph: number;
  pcuPerHour: number;
  capacityPcuPerHour: number;
  capacityVph: number;
  avgSpeedKmh: number;
  twoWheelerSpeedKmh: number;
  busSpeedKmh: number;
  congestionScore: number;
  congestionLevel: CongestionLevel;
  levelOfService: LevelOfService;
  composition: VehicleComposition;
  hasDedicatedBusLane: boolean;
  hasFootpathUpgrade: boolean;
  hasParkingRestriction: boolean;
  isClosed: boolean;
  closureType?: 'full_pedestrian' | 'emergency_only' | 'peak_hours';
  effectiveSpeedLimitKmh: number;
  volumeDeltaPct: number;
  speedDeltaPct: number;
}

/** Backwards-compatible alias for existing map components */
export type ComputedRoadState = TrafficFlow;

export interface TrafficMetrics {
  avgTravelTimeMin: number;
  avgVehicleSpeedKmh: number;
  twoWheelerAvgSpeedKmh: number;
  totalThroughputVph: number;
  totalThroughputPcuHr: number;
  congestionIndex: number; // 0 - 100
  publicTransportTravelTimeMin: number;
  pedestrianSafetyScore: number; // 0 - 100
  co2EmissionsKgPerHr: number;
  avgIntersectionDelaySec: number;
  congestedRoadKm: number;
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

export interface ModalImpactRecord {
  mode: string;
  category: VehicleCategory;
  baselineSpeedKmh: number;
  modifiedSpeedKmh: number;
  travelTimeDeltaPct: number;
  note: string;
}

export interface RoadImpactRecord {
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

export type MapLayerId =
  | 'roadNetwork'
  | 'trafficCongestion'
  | 'busRoutes'
  | 'metroCorridors'
  | 'trafficSignals'
  | 'roadClosures'
  | 'flowParticles';

export interface MapLayer {
  id: MapLayerId;
  label: string;
  description: string;
  visible: boolean;
  color: string;
  category: 'infrastructure' | 'analytics' | 'transit';
}
