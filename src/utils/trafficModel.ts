import type {
  CityNetwork,
  ScenarioModification,
} from '../types/simulation';
import type {
  ComputedRoadState,
  HourlyTrafficPoint,
  Road,
  RoadImpactRecord,
  TrafficMetrics,
} from '../types/traffic';
import { getCongestionLevel } from './formatters';

/**
 * Time-of-day demand multiplier (06:00 -> 22:00).
 * Peaks around 08:30 (510 min) and 17:30 (1050 min).
 */
export function getTimeDemandFactor(minutesFromMidnight: number): number {
  const hour = minutesFromMidnight / 60;
  const amPeak = Math.exp(-Math.pow((hour - 8.4) / 1.45, 2)) * 0.44;
  const pmPeak = Math.exp(-Math.pow((hour - 17.4) / 1.75, 2)) * 0.52;
  const middayBase = 0.68 + 0.08 * Math.sin(((hour - 6) / 16) * Math.PI);
  return Math.max(0.42, Math.min(1.32, middayBase + amPeak + pmPeak));
}

/**
 * Deterministic client-side traffic redistribution model for interactive UI prototyping.
 * Designed with the same input/output contract as the future Rust/WASM BPR equilibrium solver.
 */
export function computeNetworkState(
  network: CityNetwork,
  modifications: ScenarioModification[],
  timeOfDayMinutes: number,
  applyModifications: boolean
): {
  roadStates: Record<string, ComputedRoadState>;
  metrics: TrafficMetrics;
  roadImpacts: RoadImpactRecord[];
  hourlySeries: HourlyTrafficPoint[];
} {
  const demandFactor = getTimeDemandFactor(timeOfDayMinutes);
  const activeMods = applyModifications
    ? modifications.filter((m) => m.enabled)
    : [];

  // Map baseline states first
  const baselineStates: Record<string, ComputedRoadState> = {};
  for (const road of network.roads) {
    baselineStates[road.id] = computeSingleRoadBaseline(road, demandFactor);
  }

  // Spillover volume map accumulated from closures / lane conversions
  const spilloverVph: Record<string, number> = {};
  // Signal improvement multiplier per connected road
  const signalDelayDeltaPct: Record<string, number> = {};
  const transitPriorityRoads = new Set<string>();

  for (const mod of activeMods) {
    if (mod.targetType === 'intersection' && mod.config.type === 'signal_timing') {
      const intersection = network.intersections.find((i) => i.id === mod.targetId);
      if (!intersection) continue;
      const { cycleLengthSec, greenSplitPercent, transitSignalPriority } = mod.config.params;
      // Shorter optimal cycle around 75-95s reduces delay; very long cycles increase cross-street delay
      const cycleEff = 1 - Math.abs(cycleLengthSec - 85) / 180;
      const splitShift = (greenSplitPercent - 50) / 100; // positive helps major arterial, hurts cross street
      intersection.connectedRoadIds.forEach((roadId, idx) => {
        const isPrimary = idx % 2 === 0;
        const delta = isPrimary
          ? -(cycleEff * 0.14 + splitShift * 0.25)
          : -(cycleEff * 0.08 - splitShift * 0.32);
        signalDelayDeltaPct[roadId] = (signalDelayDeltaPct[roadId] ?? 0) + delta;
        if (transitSignalPriority) {
          transitPriorityRoads.add(roadId);
        }
      });
    }
  }

  // First pass: direct modifications on roads & spillover calculation
  const roadModsMap = new Map<string, ScenarioModification[]>();
  for (const mod of activeMods) {
    if (mod.targetType === 'road') {
      const list = roadModsMap.get(mod.targetId) ?? [];
      list.push(mod);
      roadModsMap.set(mod.targetId, list);
    }
  }

  for (const road of network.roads) {
    const mods = roadModsMap.get(road.id) ?? [];
    const base = baselineStates[road.id];
    for (const mod of mods) {
      if (mod.config.type === 'road_closure') {
        const closureFactor =
          mod.config.params.closureType === 'full_pedestrian'
            ? 0.94
            : mod.config.params.closureType === 'emergency_only'
              ? 0.88
              : 0.62;
        // 72% of displaced traffic diverts to parallel streets (28% evaporates / mode shifts)
        const displaced = base.volumeVph * closureFactor * 0.72;
        const targets = road.spilloverRoadIds.length > 0 ? road.spilloverRoadIds : [];
        if (targets.length > 0) {
          const share = displaced / targets.length;
          for (const targetId of targets) {
            spilloverVph[targetId] = (spilloverVph[targetId] ?? 0) + share;
          }
        }
      } else if (mod.config.type === 'bus_lane') {
        const lanesLost = Math.min(road.lanes - 1, mod.config.params.lanesConverted);
        const capLossRatio = lanesLost / Math.max(2, road.lanes);
        // 22% of cars divert to parallel streets, 14% shift to transit
        const diverted = base.volumeVph * capLossRatio * 0.28;
        if (road.spilloverRoadIds.length > 0) {
          const share = diverted / road.spilloverRoadIds.length;
          for (const targetId of road.spilloverRoadIds) {
            spilloverVph[targetId] = (spilloverVph[targetId] ?? 0) + share;
          }
        }
      }
    }
  }

  // Second pass: compute modified road states
  const modifiedStates: Record<string, ComputedRoadState> = {};

  for (const road of network.roads) {
    const base = baselineStates[road.id];
    if (!applyModifications) {
      modifiedStates[road.id] = base;
      continue;
    }

    const mods = roadModsMap.get(road.id) ?? [];
    let isClosed = false;
    let closureType: ComputedRoadState['closureType'];
    let hasDedicatedBusLane = false;
    let effectiveLanes = road.lanes;
    let effectiveSpeedLimit = road.speedLimitKmh;
    let volume = base.volumeVph + (spilloverVph[road.id] ?? 0);
    let busSpeedBonus = transitPriorityRoads.has(road.id) ? 1.14 : 1.0;
    let allowTransitThroughClosure = false;

    for (const mod of mods) {
      if (mod.config.type === 'road_closure') {
        isClosed = true;
        closureType = mod.config.params.closureType;
        allowTransitThroughClosure = mod.config.params.allowTransit;
        volume =
          closureType === 'full_pedestrian'
            ? 0
            : closureType === 'emergency_only'
              ? Math.round(base.volumeVph * 0.06)
              : Math.round(base.volumeVph * 0.34);
      } else if (mod.config.type === 'bus_lane') {
        hasDedicatedBusLane = true;
        effectiveLanes = Math.max(1, road.lanes - mod.config.params.lanesConverted);
        // Mode shift + slight diversion reduces private car volume on the segment
        const reduction = mod.config.params.enforcement === 'dedicated_24h' ? 0.19 : 0.11;
        volume = Math.max(120, volume * (1 - reduction));
        busSpeedBonus *= mod.config.params.enforcement === 'dedicated_24h' ? 1.38 : 1.22;
      } else if (mod.config.type === 'speed_limit') {
        effectiveSpeedLimit = mod.config.params.newSpeedLimitKmh;
        if (mod.config.params.trafficCalming) {
          volume *= 0.93;
        }
      }
    }

    const capacityPerLane =
      road.roadType === 'arterial' || road.roadType === 'boulevard' ? 880 : 680;
    const capacity = Math.max(400, effectiveLanes * capacityPerLane);
    const sigAdjust = signalDelayDeltaPct[road.id] ?? 0;

    let congestionScore: number;
    let avgSpeedKmh: number;
    let busSpeedKmh: number;

    if (isClosed && closureType === 'full_pedestrian') {
      congestionScore = 0;
      avgSpeedKmh = 0;
      busSpeedKmh = allowTransitThroughClosure ? Math.min(28, road.speedLimitKmh * 0.7) : 0;
    } else {
      // BPR-inspired volume-to-capacity congestion curve
      const vc = volume / capacity;
      const rawCongestion = Math.min(1.18, Math.max(0.12, vc * (1 + sigAdjust * 0.55)));
      congestionScore = Number(rawCongestion.toFixed(2));

      const freeFlowSpeed = effectiveSpeedLimit * 0.94;
      const bprDelay = 1 + 0.18 * Math.pow(vc, 3.2);
      avgSpeedKmh = Math.max(
        6.5,
        Math.min(effectiveSpeedLimit, (freeFlowSpeed / bprDelay) * (1 - sigAdjust * 0.45))
      );

      if (hasDedicatedBusLane) {
        busSpeedKmh = Math.min(
          effectiveSpeedLimit * 0.88,
          Math.max(avgSpeedKmh * 1.15, base.busSpeedKmh * busSpeedBonus)
        );
      } else {
        busSpeedKmh = Math.max(6, avgSpeedKmh * 0.78 * busSpeedBonus);
      }
    }

    const volumeDeltaPct =
      base.volumeVph > 0 ? ((volume - base.volumeVph) / base.volumeVph) * 100 : 0;
    const speedDeltaPct =
      base.avgSpeedKmh > 0 ? ((avgSpeedKmh - base.avgSpeedKmh) / base.avgSpeedKmh) * 100 : 0;

    modifiedStates[road.id] = {
      roadId: road.id,
      volumeVph: Math.round(volume),
      capacityVph: Math.round(capacity),
      avgSpeedKmh: Number(avgSpeedKmh.toFixed(1)),
      congestionScore,
      congestionLevel: getCongestionLevel(congestionScore, isClosed && closureType === 'full_pedestrian'),
      hasDedicatedBusLane,
      isClosed,
      closureType,
      effectiveSpeedLimitKmh: effectiveSpeedLimit,
      busSpeedKmh: Number(busSpeedKmh.toFixed(1)),
      volumeDeltaPct: Number(volumeDeltaPct.toFixed(1)),
      speedDeltaPct: Number(speedDeltaPct.toFixed(1)),
    };
  }

  const metrics = aggregateMetrics(network, modifiedStates, activeMods);
  const roadImpacts = buildRoadImpacts(network, baselineStates, modifiedStates, roadModsMap, spilloverVph);
  const hourlySeries = buildHourlySeries(network, modifications);

  return {
    roadStates: modifiedStates,
    metrics,
    roadImpacts,
    hourlySeries,
  };
}

function computeSingleRoadBaseline(road: Road, demandFactor: number): ComputedRoadState {
  const capacityPerLane =
    road.roadType === 'arterial' || road.roadType === 'boulevard' ? 880 : 680;
  const capacity = Math.max(400, road.lanes * capacityPerLane);
  const volume = Math.round(road.baseVolumeVph * demandFactor);
  const congestionScore = Number(
    Math.min(1.12, Math.max(0.14, road.baseCongestionScore * (0.62 + 0.44 * demandFactor))).toFixed(2)
  );
  const speedAdjust = Math.max(0.58, 1.18 - congestionScore * 0.56);
  const avgSpeedKmh = Number(
    Math.max(8, Math.min(road.speedLimitKmh, road.baseSpeedKmh * speedAdjust)).toFixed(1)
  );
  const busSpeedKmh = Number(Math.max(7.2, avgSpeedKmh * 0.78).toFixed(1));

  return {
    roadId: road.id,
    volumeVph: volume,
    capacityVph: Math.round(capacity),
    avgSpeedKmh,
    congestionScore,
    congestionLevel: getCongestionLevel(congestionScore),
    hasDedicatedBusLane: false,
    isClosed: false,
    effectiveSpeedLimitKmh: road.speedLimitKmh,
    busSpeedKmh,
    volumeDeltaPct: 0,
    speedDeltaPct: 0,
  };
}

export function aggregateMetrics(
  network: CityNetwork,
  states: Record<string, ComputedRoadState>,
  activeMods: ScenarioModification[]
): TrafficMetrics {
  const openRoads = network.roads.filter((r) => !states[r.id]?.isClosed || states[r.id].volumeVph > 0);
  const totalVolume = openRoads.reduce((sum, r) => sum + (states[r.id]?.volumeVph ?? 0), 0);
  const weightedSpeedNum = openRoads.reduce(
    (sum, r) => sum + (states[r.id]?.avgSpeedKmh ?? 0) * Math.max(100, states[r.id]?.volumeVph ?? 0),
    0
  );
  const weightedSpeedDen = openRoads.reduce(
    (sum, r) => sum + Math.max(100, states[r.id]?.volumeVph ?? 0),
    0
  );
  const avgVehicleSpeedKmh = weightedSpeedDen > 0 ? weightedSpeedNum / weightedSpeedDen : 24;

  // Typical 7.2 km urban corridor trip
  const avgTravelTimeMin = (7.2 / Math.max(8, avgVehicleSpeedKmh)) * 60;

  // Bus corridor speed weighted by daily ridership
  const busRoads = network.roads.filter((r) => r.hasBusRoute && (states[r.id]?.busSpeedKmh ?? 0) > 0);
  const busNum = busRoads.reduce(
    (sum, r) => sum + (states[r.id]?.busSpeedKmh ?? 14) * Math.max(500, r.busRidershipDaily),
    0
  );
  const busDen = busRoads.reduce((sum, r) => sum + Math.max(500, r.busRidershipDaily), 0);
  const avgBusSpeed = busDen > 0 ? busNum / busDen : 15.5;
  const publicTransportTravelTimeMin = (7.2 / Math.max(7, avgBusSpeed)) * 60 + 2.4;

  const avgCongestion =
    openRoads.reduce((sum, r) => sum + (states[r.id]?.congestionScore ?? 0), 0) /
    Math.max(1, openRoads.length);
  const congestionIndex = Math.round(Math.min(100, avgCongestion * 82));

  const congestedRoadKm =
    network.roads
      .filter((r) => (states[r.id]?.congestionScore ?? 0) >= 0.72)
      .reduce((sum, r) => sum + r.lengthMeters, 0) / 1000;

  const busLaneCount = activeMods.filter((m) => m.type === 'bus_lane' && m.enabled).length;
  const signalModCount = activeMods.filter((m) => m.type === 'signal_timing' && m.enabled).length;

  const avgIntersectionDelaySec = Math.max(
    14,
    network.intersections.reduce((s, i) => s + i.avgDelaySec, 0) /
      Math.max(1, network.intersections.length) *
      (0.75 + avgCongestion * 0.45) -
      signalModCount * 2.8
  );

  // Rough hourly CO2 proxy (kg/hr) — improves with bus lanes & higher average speeds
  const co2EmissionsKgPerHr = Math.round(
    totalVolume * 0.165 * (1 + Math.max(0, 28 - avgVehicleSpeedKmh) * 0.018) * (1 - busLaneCount * 0.03)
  );

  return {
    avgTravelTimeMin: Number(avgTravelTimeMin.toFixed(1)),
    avgVehicleSpeedKmh: Number(avgVehicleSpeedKmh.toFixed(1)),
    totalThroughputVph: Math.round(totalVolume),
    congestionIndex,
    publicTransportTravelTimeMin: Number(publicTransportTravelTimeMin.toFixed(1)),
    co2EmissionsKgPerHr,
    avgIntersectionDelaySec: Number(avgIntersectionDelaySec.toFixed(1)),
    congestedRoadKm: Number(congestedRoadKm.toFixed(2)),
  };
}

function buildRoadImpacts(
  network: CityNetwork,
  baseline: Record<string, ComputedRoadState>,
  modified: Record<string, ComputedRoadState>,
  roadModsMap: Map<string, ScenarioModification[]>,
  spilloverVph: Record<string, number>
): RoadImpactRecord[] {
  return network.roads
    .map((road) => {
      const b = baseline[road.id];
      const m = modified[road.id];
      const mods = roadModsMap.get(road.id) ?? [];
      const spill = spilloverVph[road.id] ?? 0;

      const baseTT = b.avgSpeedKmh > 0 ? road.lengthMeters / 1000 / b.avgSpeedKmh : 0;
      const modTT = m.avgSpeedKmh > 0 ? road.lengthMeters / 1000 / m.avgSpeedKmh : 0;
      const deltaTT =
        m.isClosed && m.volumeVph === 0
          ? -100
          : baseTT > 0
            ? ((modTT - baseTT) / baseTT) * 100
            : 0;

      let impactType: RoadImpactRecord['impactType'] = 'neutral';
      let reason = 'Minimal network effect';

      if (m.isClosed) {
        impactType = 'mixed';
        reason = 'Corridor closed to private vehicles; traffic diverted to parallel streets';
      } else if (mods.some((mod) => mod.type === 'bus_lane')) {
        impactType = m.congestionScore > b.congestionScore + 0.08 ? 'mixed' : 'positive';
        reason = `Dedicated bus lane (+${Math.round(((m.busSpeedKmh - b.busSpeedKmh) / Math.max(1, b.busSpeedKmh)) * 100)}% transit speed, reduced general lane capacity)`;
      } else if (spill > 80) {
        impactType = 'negative';
        reason = `Absorbing +${Math.round(spill)} veh/hr diverted spillover from adjacent corridor changes`;
      } else if (mods.some((mod) => mod.type === 'speed_limit')) {
        impactType = deltaTT > 4 ? 'mixed' : 'positive';
        reason = `Speed limit adjusted to ${m.effectiveSpeedLimitKmh} km/h for safety and flow smoothing`;
      } else if (deltaTT < -3) {
        impactType = 'positive';
        reason = 'Improved green-wave progression from signal retiming';
      } else if (deltaTT > 3.5) {
        impactType = 'negative';
        reason = 'Increased queue delay from cross-street signal reallocation';
      }

      return {
        roadId: road.id,
        roadName: road.name,
        roadType: road.roadType,
        baselineVolume: b.volumeVph,
        modifiedVolume: m.volumeVph,
        baselineSpeed: b.avgSpeedKmh,
        modifiedSpeed: m.avgSpeedKmh,
        baselineCongestion: Math.round(b.congestionScore * 100),
        modifiedCongestion: Math.round(m.congestionScore * 100),
        deltaTravelTimePct: Number(deltaTT.toFixed(1)),
        impactType,
        reason,
      };
    })
    .sort((a, b) => Math.abs(b.modifiedCongestion - b.baselineCongestion) - Math.abs(a.modifiedCongestion - a.baselineCongestion));
}

function buildHourlySeries(
  network: CityNetwork,
  modifications: ScenarioModification[]
): HourlyTrafficPoint[] {
  const hours = [6, 7, 8, 9, 10, 12, 14, 16, 17, 18, 19, 20, 22];
  const activeMods = modifications.filter((m) => m.enabled);

  // Estimate aggregate scaling factors once so hourly chart is fast and responsive
  const hasClosures = activeMods.some((m) => m.type === 'road_closure');
  const busLanes = activeMods.filter((m) => m.type === 'bus_lane').length;
  const signalMods = activeMods.filter((m) => m.type === 'signal_timing').length;
  const speedMods = activeMods.filter((m) => m.type === 'speed_limit').length;

  const baseSum = network.roads.reduce((s, r) => s + r.baseVolumeVph, 0);
  const baseAvgSpeed =
    network.roads.reduce((s, r) => s + r.baseSpeedKmh, 0) / Math.max(1, network.roads.length);

  return hours.map((h) => {
    const f = getTimeDemandFactor(h * 60);
    const baselineVolume = Math.round(baseSum * f);
    const modVolMultiplier =
      1 - (hasClosures ? 0.045 : 0) - busLanes * 0.025 - speedMods * 0.01;
    const modifiedVolume = Math.round(baselineVolume * Math.max(0.75, modVolMultiplier));

    const peakStress = Math.max(0, f - 0.85);
    const baselineSpeed = Number(Math.max(12, baseAvgSpeed * (1.14 - f * 0.34)).toFixed(1));
    // Realistic trade-off: road closures + bus lanes slightly lower peak private car speed during heavy peaks unless signal timing compensates
    const modSpeedDelta =
      signalMods * 1.4 - (hasClosures ? 1.8 + peakStress * 3.5 : 0) - busLanes * (0.7 + peakStress * 1.2) - speedMods * 0.9;
    const modifiedSpeed = Number(Math.max(9.5, baselineSpeed + modSpeedDelta).toFixed(1));

    const baselineTransitTime = Number(((7.2 / Math.max(9, baselineSpeed * 0.78)) * 60 + 2.4).toFixed(1));
    const transitSpeedGain = 1 + busLanes * 0.14 + signalMods * 0.05;
    const modifiedTransitTime = Number(
      ((7.2 / Math.max(10, baselineSpeed * 0.78 * transitSpeedGain)) * 60 + 2.1).toFixed(1)
    );

    return {
      hour: `${String(h).padStart(2, '0')}:00`,
      hourIndex: h,
      baselineVolume,
      modifiedVolume,
      baselineSpeed,
      modifiedSpeed,
      baselineTransitTime,
      modifiedTransitTime,
    };
  });
}
