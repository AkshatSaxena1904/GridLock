export type RoadType =
  | 'arterial'
  | 'boulevard'
  | 'collector'
  | 'transit_corridor'
  | 'local';

export type CongestionLevel = 'low' | 'medium' | 'high' | 'severe' | 'closed';

export type Coordinate = [number, number]; // [lng, lat]

export interface Road {
  id: string;
  osmWayId: string;
  name: string;
  district: string;
  roadType: RoadType;
  lanes: number;
  speedLimitKmh: number;
  lengthMeters: number;
  coordinates: Coordinate[];
  /** Baseline traffic volume in vehicles per hour */
  baseVolumeVph: number;
  /** Baseline average vehicle speed in km/h */
  baseSpeedKmh: number;
  /** Baseline congestion ratio (0.0 to 1.0+) */
  baseCongestionScore: number;
  /** Whether a public bus route currently runs along this segment */
  hasBusRoute: boolean;
  busRouteIds: string[];
  /** Daily bus ridership passing through this segment */
  busRidershipDaily: number;
  /** Adjacent / parallel road IDs that absorb spilled traffic on capacity reductions */
  spilloverRoadIds: string[];
  oneWay?: boolean;
}

export interface SignalTiming {
  cycleLengthSec: number;
  greenSplitPercent: number;
  transitSignalPriority: boolean;
  pedestrianPhaseSec: number;
}

export interface Intersection {
  id: string;
  osmNodeId: string;
  name: string;
  coordinates: Coordinate;
  connectedRoadIds: string[];
  hasTrafficSignal: boolean;
  signalTiming: SignalTiming;
  avgDelaySec: number;
  queueLengthVehicles: number;
  pedestrianVolumePph: number;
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

export interface ComputedRoadState {
  roadId: string;
  volumeVph: number;
  capacityVph: number;
  avgSpeedKmh: number;
  congestionScore: number;
  congestionLevel: CongestionLevel;
  hasDedicatedBusLane: boolean;
  isClosed: boolean;
  closureType?: 'full_pedestrian' | 'emergency_only' | 'peak_hours';
  effectiveSpeedLimitKmh: number;
  busSpeedKmh: number;
  volumeDeltaPct: number;
  speedDeltaPct: number;
}

export interface TrafficMetrics {
  avgTravelTimeMin: number;
  avgVehicleSpeedKmh: number;
  totalThroughputVph: number;
  congestionIndex: number; // 0 - 100
  publicTransportTravelTimeMin: number;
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

export interface RoadImpactRecord {
  roadId: string;
  roadName: string;
  roadType: RoadType;
  baselineVolume: number;
  modifiedVolume: number;
  baselineSpeed: number;
  modifiedSpeed: number;
  baselineCongestion: number;
  modifiedCongestion: number;
  deltaTravelTimePct: number;
  impactType: 'positive' | 'negative' | 'mixed' | 'neutral';
  reason: string;
}

export type MapLayerId =
  | 'roadNetwork'
  | 'trafficCongestion'
  | 'busRoutes'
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
