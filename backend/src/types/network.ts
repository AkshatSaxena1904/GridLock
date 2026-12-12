export type Coordinate = [number, number]; // [longitude, latitude] EPSG:4326

export interface GeoJsonPoint {
  type: 'Point';
  coordinates: Coordinate;
}

export interface GeoJsonLineString {
  type: 'LineString';
  coordinates: Coordinate[];
}

export interface GeoJsonPolygon {
  type: 'Polygon';
  coordinates: Coordinate[][];
}

export type RoadType =
  | 'arterial'
  | 'ring_road'
  | 'boulevard'
  | 'flyover'
  | 'collector'
  | 'transit_corridor'
  | 'local';

export type JunctionType =
  | 'signalized'
  | 'roundabout'
  | 'grade_separated'
  | 'unsignalized';

export type CongestionLevel = 'low' | 'medium' | 'high' | 'severe' | 'closed';

export type LevelOfService = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type VehicleCategory =
  | 'two_wheeler'
  | 'car'
  | 'auto_rickshaw'
  | 'bus'
  | 'truck'
  | 'pedestrian'
  | 'cyclist';

/**
 * Indian mixed-traffic composition (IRC-106 aligned).
 * Motorised shares sum to 100; non-motorised tracked in persons/hour.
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

/**
 * Demand input per corridor or origin-destination zone for a time slice (IST).
 */
export interface VehicleDemand {
  timeOfDayMinutes: number; // 0..1439 IST
  demandMultiplier: number; // e.g., 1.25 during 09:30 AM or 18:30 PM IST peak
  totalVolumeVph: number;
  totalPcuPerHour: number;
  composition: VehicleComposition;
}

export interface SignalTiming {
  cycleLengthSec: number;
  greenSplitPercent: number;
  transitSignalPriority: boolean;
  pedestrianPhaseSec: number;
}

export interface Road {
  id: string;
  cityId: string;
  osmWayId: string;
  name: string;
  locality: string;
  roadType: RoadType;
  lanes: number;
  carriagewayWidthM: number;
  footpathWidthM: number;
  speedLimitKmh: number;
  lengthMeters: number;
  geometry: GeoJsonLineString;
  baseVolumeVph: number;
  baseSpeedKmh: number;
  baseCongestionScore: number;
  baseComposition: VehicleComposition;
  hasBusRoute: boolean;
  hasMetroAlignment: boolean;
  busRidershipDaily: number;
  oneWay: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Intersection {
  id: string;
  cityId: string;
  osmNodeId: string;
  name: string;
  locality: string;
  junctionType: JunctionType;
  geometry: GeoJsonPoint;
  connectedRoadIds: string[];
  hasTrafficSignal: boolean;
  signalTiming: SignalTiming;
  avgDelaySec: number;
  queueLengthMeters: number;
  pedestrianVolumePph: number;
  hasPedestrianCrossing: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TrafficFlow {
  roadId: string;
  timeOfDayMinutes: number;
  volumeVph: number;
  pcuPerHour: number;
  capacityPcuPerHour: number;
  avgSpeedKmh: number;
  twoWheelerSpeedKmh: number;
  busSpeedKmh: number;
  congestionScore: number;
  congestionLevel: CongestionLevel;
  levelOfService: LevelOfService;
  composition: VehicleComposition;
  volumeDeltaPct: number;
  speedDeltaPct: number;
}
