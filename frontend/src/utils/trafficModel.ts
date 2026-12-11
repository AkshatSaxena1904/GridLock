import type {
  CityNetwork,
  ImpactAssessment,
  Intervention,
} from '../types/simulation';
import type {
  HourlyTrafficPoint,
  ModalImpactRecord,
  Road,
  RoadImpactRecord,
  TrafficFlow,
  TrafficMetrics,
  VehicleComposition,
} from '../types/traffic';
import { getCongestionLevel, getLevelOfService } from './formatters';

/**
 * Indian urban peak demand curve (06:00 -> 22:00 IST).
 * Reflects Indian office & IT corridor timings: AM Peak ~09:30 IST, PM Peak ~18:45 IST.
 */
export function getTimeDemandFactor(minutesFromMidnight: number): number {
  const hour = minutesFromMidnight / 60;
  const amPeak = Math.exp(-Math.pow((hour - 9.4) / 1.45, 2)) * 0.44;
  const pmPeak = Math.exp(-Math.pow((hour - 18.6) / 1.75, 2)) * 0.54;
  const middayBase = 0.68 + 0.08 * Math.sin(((hour - 6) / 16) * Math.PI);
  return Math.max(0.42, Math.min(1.34, middayBase + amPeak + pmPeak));
}

/**
 * Computes Indian IRC-106 Passenger Car Units (PCU/hr) from total motorised volume & modal mix.
 * Factors: Two-wheeler 0.50, Auto-rickshaw 0.75, Car 1.00, Bus 3.00, Truck 3.50.
 */
export function computePcuPerHour(
  volumeVph: number,
  comp: VehicleComposition
): number {
  const pcuFactor =
    (comp.twoWheelerPct / 100) * 0.5 +
    (comp.carPct / 100) * 1.0 +
    (comp.autoRickshawPct / 100) * 0.75 +
    (comp.busPct / 100) * 3.0 +
    (comp.truckPct / 100) * 3.5;
  return Math.round(volumeVph * Math.max(0.55, pcuFactor));
}

function computeBaselineFlow(road: Road, timeOfDayMinutes: number): TrafficFlow {
  const demandFactor = getTimeDemandFactor(timeOfDayMinutes);
  const capacityPerLanePcu =
    road.roadType === 'ring_road' || road.roadType === 'flyover' || road.roadType === 'boulevard'
      ? 920
      : road.roadType === 'arterial' || road.roadType === 'transit_corridor'
        ? 840
        : 660;
  const capacityPcuPerHour = Math.max(450, road.lanes * capacityPerLanePcu);
  const volumeVph = Math.round(road.baseVolumeVph * demandFactor);
  const pcuPerHour = computePcuPerHour(volumeVph, road.baseComposition);
  const congestionScore = Number(
    Math.min(1.14, Math.max(0.14, road.baseCongestionScore * (0.6 + 0.45 * demandFactor))).toFixed(2)
  );
  const speedAdjust = Math.max(0.56, 1.16 - congestionScore * 0.55);
  const avgSpeedKmh = Number(
    Math.max(8, Math.min(road.speedLimitKmh, road.baseSpeedKmh * speedAdjust)).toFixed(1)
  );
  // Two-wheelers filter slightly faster than cars in moderate Indian urban queues
  const twoWheelerSpeedKmh = Number(
    Math.min(road.speedLimitKmh, avgSpeedKmh * 1.14).toFixed(1)
  );
  const busSpeedKmh = Number(Math.max(7.2, avgSpeedKmh * 0.76).toFixed(1));

  return {
    roadId: road.id,
    timeOfDayMinutes,
    volumeVph,
    pcuPerHour,
    capacityPcuPerHour,
    capacityVph: Math.round(capacityPcuPerHour / 0.88),
    avgSpeedKmh,
    twoWheelerSpeedKmh,
    busSpeedKmh,
    congestionScore,
    congestionLevel: getCongestionLevel(congestionScore),
    levelOfService: getLevelOfService(congestionScore),
    composition: road.baseComposition,
    hasDedicatedBusLane: false,
    hasFootpathUpgrade: false,
    hasParkingRestriction: false,
    isClosed: false,
    effectiveSpeedLimitKmh: road.speedLimitKmh,
    volumeDeltaPct: 0,
    speedDeltaPct: 0,
  };
}

/**
 * Full deterministic client-side Indian mixed-traffic BPR equilibrium model.
 * Produces a complete ImpactAssessment matching the Rust/WASM future engine contract.
 */
export function evaluateScenarioAssessment(
  projectId: string,
  scenarioId: string,
  network: CityNetwork,
  interventions: Intervention[],
  timeOfDayMinutes: number
): ImpactAssessment {
  const activeInterventions = interventions.filter((m) => m.enabled);

  const baselineFlows: Record<string, TrafficFlow> = {};
  for (const road of network.roads) {
    baselineFlows[road.id] = computeBaselineFlow(road, timeOfDayMinutes);
  }

  const spilloverVph: Record<string, number> = {};
  const junctionDelayDeltaPct: Record<string, number> = {};
  const transitPriorityRoads = new Set<string>();

  // 1. Evaluate junction-level interventions
  for (const item of activeInterventions) {
    if (item.targetType !== 'intersection') continue;
    const node = network.intersections.find((i) => i.id === item.targetId);
    if (!node) continue;

    if (item.config.type === 'signal_timing') {
      const { cycleLengthSec, greenSplitPercent, transitSignalPriority } = item.config.params;
      const cycleEff = 1 - Math.abs(cycleLengthSec - 90) / 180;
      const splitShift = (greenSplitPercent - 50) / 100;
      node.connectedRoadIds.forEach((roadId, idx) => {
        const isPrimary = idx % 2 === 0;
        const delta = isPrimary
          ? -(cycleEff * 0.14 + splitShift * 0.24)
          : -(cycleEff * 0.08 - splitShift * 0.28);
        junctionDelayDeltaPct[roadId] = (junctionDelayDeltaPct[roadId] ?? 0) + delta;
        if (transitSignalPriority) transitPriorityRoads.add(roadId);
      });
    } else if (item.config.type === 'junction_redesign') {
      const { designType, signalSynchronisation } = item.config.params;
      const bonus =
        designType === 'channelised_left'
          ? -0.15
          : designType === 'bus_queue_jump'
            ? -0.11
            : -0.07;
      node.connectedRoadIds.forEach((roadId) => {
        junctionDelayDeltaPct[roadId] =
          (junctionDelayDeltaPct[roadId] ?? 0) + bonus - (signalSynchronisation ? 0.05 : 0);
        if (designType === 'bus_queue_jump') transitPriorityRoads.add(roadId);
      });
    }
  }

  // 2. Index road-level interventions & calculate spillover volume
  const roadModsMap = new Map<string, Intervention[]>();
  for (const item of activeInterventions) {
    if (item.targetType === 'road') {
      const list = roadModsMap.get(item.targetId) ?? [];
      list.push(item);
      roadModsMap.set(item.targetId, list);
    }
  }

  for (const road of network.roads) {
    const mods = roadModsMap.get(road.id) ?? [];
    const base = baselineFlows[road.id];
    for (const mod of mods) {
      if (mod.config.type === 'road_closure') {
        const closureFactor =
          mod.config.params.closureType === 'full_pedestrian'
            ? 0.94
            : mod.config.params.closureType === 'emergency_only'
              ? 0.88
              : 0.62;
        const displaced = base.volumeVph * closureFactor * 0.72;
        if (road.spilloverRoadIds.length > 0) {
          const share = displaced / road.spilloverRoadIds.length;
          for (const targetId of road.spilloverRoadIds) {
            spilloverVph[targetId] = (spilloverVph[targetId] ?? 0) + share;
          }
        }
      } else if (mod.config.type === 'bus_lane') {
        const lanesLost = Math.min(road.lanes - 1, mod.config.params.lanesConverted);
        const capLossRatio = lanesLost / Math.max(2, road.lanes);
        const diverted = base.volumeVph * capLossRatio * 0.27;
        if (road.spilloverRoadIds.length > 0) {
          const share = diverted / road.spilloverRoadIds.length;
          for (const targetId of road.spilloverRoadIds) {
            spilloverVph[targetId] = (spilloverVph[targetId] ?? 0) + share;
          }
        }
      }
    }
  }

  // 3. Compute modified TrafficFlow per road
  const modifiedFlows: Record<string, TrafficFlow> = {};
  for (const road of network.roads) {
    const base = baselineFlows[road.id];
    const mods = roadModsMap.get(road.id) ?? [];

    let isClosed = false;
    let closureType: TrafficFlow['closureType'];
    let hasDedicatedBusLane = false;
    let hasFootpathUpgrade = false;
    let hasParkingRestriction = false;
    let effectiveLanes = road.lanes;
    let effectiveSpeedLimit = road.speedLimitKmh;
    let volume = base.volumeVph + (spilloverVph[road.id] ?? 0);
    let busSpeedBonus = transitPriorityRoads.has(road.id) ? 1.14 : 1.0;
    let allowTransitThroughClosure = false;
    let capacityMultiplier = 1.0;
    const composition: VehicleComposition = { ...road.baseComposition };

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
        composition.pedestrianPph = Math.round(composition.pedestrianPph * 1.45);
      } else if (mod.config.type === 'bus_lane') {
        hasDedicatedBusLane = true;
        effectiveLanes = Math.max(1, road.lanes - mod.config.params.lanesConverted);
        const reduction = mod.config.params.enforcement === 'dedicated_24h' ? 0.18 : 0.11;
        volume = Math.max(140, volume * (1 - reduction));
        busSpeedBonus *= mod.config.params.enforcement === 'dedicated_24h' ? 1.38 : 1.22;
        composition.busPct = Number(Math.min(18, composition.busPct + 2.5).toFixed(1));
        composition.carPct = Number(Math.max(10, composition.carPct - 2.5).toFixed(1));
      } else if (mod.config.type === 'speed_limit') {
        effectiveSpeedLimit = mod.config.params.newSpeedLimitKmh;
        if (mod.config.params.trafficCalming) {
          volume *= 0.94;
        }
        if (mod.config.params.noParkingEnforcement) {
          hasParkingRestriction = true;
          // Clearing curbside encroachments / illegal parking restores ~14% effective carriageway capacity
          capacityMultiplier *= 1.14;
        }
      } else if (mod.config.type === 'footpath_improvement') {
        hasFootpathUpgrade = true;
        // Dedicated auto bays + footpaths reduce kerb friction (+8% effective flow, +25% walking)
        capacityMultiplier *= mod.config.params.autoRickshawBay ? 1.08 : 0.97;
        composition.pedestrianPph = Math.round(composition.pedestrianPph * 1.28);
        composition.cyclistPph = Math.round(composition.cyclistPph * 1.15);
      }
    }

    const capacityPerLanePcu =
      road.roadType === 'ring_road' || road.roadType === 'flyover' || road.roadType === 'boulevard'
        ? 920
        : road.roadType === 'arterial' || road.roadType === 'transit_corridor'
          ? 840
          : 660;
    const capacityPcuPerHour = Math.round(
      Math.max(420, effectiveLanes * capacityPerLanePcu * capacityMultiplier)
    );
    const pcuPerHour = computePcuPerHour(Math.round(volume), composition);
    const sigAdjust = junctionDelayDeltaPct[road.id] ?? 0;

    let congestionScore: number;
    let avgSpeedKmh: number;
    let twoWheelerSpeedKmh: number;
    let busSpeedKmh: number;

    if (isClosed && closureType === 'full_pedestrian') {
      congestionScore = 0;
      avgSpeedKmh = 0;
      twoWheelerSpeedKmh = 0;
      busSpeedKmh = allowTransitThroughClosure ? Math.min(26, road.speedLimitKmh * 0.68) : 0;
    } else {
      const vc = pcuPerHour / capacityPcuPerHour;
      congestionScore = Number(
        Math.min(1.18, Math.max(0.12, vc * (1 + sigAdjust * 0.55))).toFixed(2)
      );
      const freeFlowSpeed = effectiveSpeedLimit * 0.93;
      const bprDelay = 1 + 0.19 * Math.pow(vc, 3.1);
      avgSpeedKmh = Number(
        Math.max(
          6.5,
          Math.min(effectiveSpeedLimit, (freeFlowSpeed / bprDelay) * (1 - sigAdjust * 0.45))
        ).toFixed(1)
      );
      twoWheelerSpeedKmh = Number(
        Math.min(effectiveSpeedLimit, avgSpeedKmh * 1.14).toFixed(1)
      );
      busSpeedKmh = Number(
        (hasDedicatedBusLane
          ? Math.min(
              effectiveSpeedLimit * 0.88,
              Math.max(avgSpeedKmh * 1.16, base.busSpeedKmh * busSpeedBonus)
            )
          : Math.max(6, avgSpeedKmh * 0.76 * busSpeedBonus)
        ).toFixed(1)
      );
    }

    const volumeDeltaPct =
      base.volumeVph > 0 ? Number((((volume - base.volumeVph) / base.volumeVph) * 100).toFixed(1)) : 0;
    const speedDeltaPct =
      base.avgSpeedKmh > 0
        ? Number((((avgSpeedKmh - base.avgSpeedKmh) / base.avgSpeedKmh) * 100).toFixed(1))
        : 0;

    modifiedFlows[road.id] = {
      roadId: road.id,
      timeOfDayMinutes,
      volumeVph: Math.round(volume),
      pcuPerHour,
      capacityPcuPerHour,
      capacityVph: Math.round(capacityPcuPerHour / 0.88),
      avgSpeedKmh,
      twoWheelerSpeedKmh,
      busSpeedKmh,
      congestionScore,
      congestionLevel: getCongestionLevel(
        congestionScore,
        isClosed && closureType === 'full_pedestrian'
      ),
      levelOfService: getLevelOfService(
        congestionScore,
        isClosed && closureType === 'full_pedestrian'
      ),
      composition,
      hasDedicatedBusLane,
      hasFootpathUpgrade,
      hasParkingRestriction,
      isClosed,
      closureType,
      effectiveSpeedLimitKmh: effectiveSpeedLimit,
      volumeDeltaPct,
      speedDeltaPct,
    };
  }

  const baselineMetrics = aggregateMetrics(network, baselineFlows, []);
  const modifiedMetrics = aggregateMetrics(network, modifiedFlows, activeInterventions);
  const roadImpacts = buildRoadImpacts(
    network,
    baselineFlows,
    modifiedFlows,
    roadModsMap,
    spilloverVph
  );
  const hourlySeries = buildHourlySeries(network, activeInterventions);
  const modalImpacts = buildModalImpacts(baselineMetrics, modifiedMetrics, activeInterventions);

  const { positiveFindings, spilloverRisks, recommendedMitigations } = buildAssessmentNarrative(
    baselineMetrics,
    modifiedMetrics,
    roadImpacts,
    activeInterventions
  );

  const estimatedCapexInrCrore = Number(
    (
      activeInterventions.reduce((sum, m) => sum + (m.estimatedCostInrLakhs || 45), 0) / 100
    ).toFixed(2)
  );

  return {
    projectId,
    scenarioId,
    evaluatedTimeOfDayMinutes: timeOfDayMinutes,
    baselineFlows,
    modifiedFlows,
    baselineMetrics,
    modifiedMetrics,
    roadImpacts,
    hourlySeries,
    modalImpacts,
    positiveFindings,
    spilloverRisks,
    recommendedMitigations,
    estimatedCapexInrCrore,
  };
}

function aggregateMetrics(
  network: CityNetwork,
  flows: Record<string, TrafficFlow>,
  activeMods: Intervention[]
): TrafficMetrics {
  const openRoads = network.roads.filter(
    (r) => !flows[r.id]?.isClosed || flows[r.id].volumeVph > 0
  );
  const totalThroughputVph = openRoads.reduce((sum, r) => sum + (flows[r.id]?.volumeVph ?? 0), 0);
  const totalThroughputPcuHr = openRoads.reduce((sum, r) => sum + (flows[r.id]?.pcuPerHour ?? 0), 0);

  const weightedSpeedNum = openRoads.reduce(
    (sum, r) => sum + (flows[r.id]?.avgSpeedKmh ?? 0) * Math.max(100, flows[r.id]?.volumeVph ?? 0),
    0
  );
  const weighted2WNum = openRoads.reduce(
    (sum, r) =>
      sum + (flows[r.id]?.twoWheelerSpeedKmh ?? 0) * Math.max(100, flows[r.id]?.volumeVph ?? 0),
    0
  );
  const weightedDen = openRoads.reduce(
    (sum, r) => sum + Math.max(100, flows[r.id]?.volumeVph ?? 0),
    0
  );
  const avgVehicleSpeedKmh = weightedDen > 0 ? weightedSpeedNum / weightedDen : 22;
  const twoWheelerAvgSpeedKmh = weightedDen > 0 ? weighted2WNum / weightedDen : 25;

  // Standard 8 km Indian urban commute corridor
  const avgTravelTimeMin = (8.0 / Math.max(8, avgVehicleSpeedKmh)) * 60;

  const busRoads = network.roads.filter(
    (r) => r.hasBusRoute && (flows[r.id]?.busSpeedKmh ?? 0) > 0
  );
  const busNum = busRoads.reduce(
    (sum, r) => sum + (flows[r.id]?.busSpeedKmh ?? 14) * Math.max(500, r.busRidershipDaily),
    0
  );
  const busDen = busRoads.reduce((sum, r) => sum + Math.max(500, r.busRidershipDaily), 0);
  const avgBusSpeed = busDen > 0 ? busNum / busDen : 15;
  const publicTransportTravelTimeMin = (8.0 / Math.max(7, avgBusSpeed)) * 60 + 2.5;

  const avgCongestion =
    openRoads.reduce((sum, r) => sum + (flows[r.id]?.congestionScore ?? 0), 0) /
    Math.max(1, openRoads.length);
  const congestionIndex = Math.round(Math.min(100, avgCongestion * 82));

  const congestedRoadKm =
    network.roads
      .filter((r) => (flows[r.id]?.congestionScore ?? 0) >= 0.72)
      .reduce((sum, r) => sum + r.lengthMeters, 0) / 1000;

  const busLaneCount = activeMods.filter((m) => m.type === 'bus_lane').length;
  const signalCount = activeMods.filter(
    (m) => m.type === 'signal_timing' || m.type === 'junction_redesign'
  ).length;
  const pedFriendlyCount = activeMods.filter(
    (m) =>
      m.type === 'footpath_improvement' ||
      m.type === 'road_closure' ||
      m.type === 'speed_limit'
  ).length;

  const basePedScore = 54;
  const pedestrianSafetyScore = Math.min(
    96,
    Math.round(basePedScore + pedFriendlyCount * 9 + signalCount * 3 - Math.max(0, congestionIndex - 70) * 0.2)
  );

  const avgIntersectionDelaySec = Math.max(
    16,
    (network.intersections.reduce((s, i) => s + i.avgDelaySec, 0) /
      Math.max(1, network.intersections.length)) *
      (0.75 + avgCongestion * 0.44) -
      signalCount * 3.8
  );

  const co2EmissionsKgPerHr = Math.round(
    totalThroughputPcuHr *
      0.155 *
      (1 + Math.max(0, 28 - avgVehicleSpeedKmh) * 0.017) *
      (1 - busLaneCount * 0.035)
  );

  return {
    avgTravelTimeMin: Number(avgTravelTimeMin.toFixed(1)),
    avgVehicleSpeedKmh: Number(avgVehicleSpeedKmh.toFixed(1)),
    twoWheelerAvgSpeedKmh: Number(twoWheelerAvgSpeedKmh.toFixed(1)),
    totalThroughputVph: Math.round(totalThroughputVph),
    totalThroughputPcuHr: Math.round(totalThroughputPcuHr),
    congestionIndex,
    publicTransportTravelTimeMin: Number(publicTransportTravelTimeMin.toFixed(1)),
    pedestrianSafetyScore,
    co2EmissionsKgPerHr,
    avgIntersectionDelaySec: Number(avgIntersectionDelaySec.toFixed(1)),
    congestedRoadKm: Number(congestedRoadKm.toFixed(2)),
  };
}

function buildModalImpacts(
  base: TrafficMetrics,
  mod: TrafficMetrics,
  activeMods: Intervention[]
): ModalImpactRecord[] {
  const hasBusLane = activeMods.some((m) => m.type === 'bus_lane');
  const hasFootpath = activeMods.some(
    (m) => m.type === 'footpath_improvement' || m.type === 'road_closure'
  );
  const baseBusSpeed = Number((8 / ((base.publicTransportTravelTimeMin - 2.5) / 60)).toFixed(1));
  const modBusSpeed = Number((8 / ((mod.publicTransportTravelTimeMin - 2.5) / 60)).toFixed(1));

  const ttDelta = (bSpd: number, mSpd: number) =>
    mSpd > 0 && bSpd > 0 ? Number((((bSpd / mSpd) - 1) * 100).toFixed(1)) : 0;

  return [
    {
      mode: 'City Buses (TGSRTC / BMTC / BEST)',
      category: 'bus',
      baselineSpeedKmh: baseBusSpeed,
      modifiedSpeedKmh: modBusSpeed,
      travelTimeDeltaPct: ttDelta(baseBusSpeed, modBusSpeed),
      note: hasBusLane
        ? 'Dedicated bus lane & signal priority cut peak dwell delays'
        : 'Moves in mixed arterial traffic stream',
    },
    {
      mode: 'Two-Wheelers (Motorcycles & Scooters)',
      category: 'two_wheeler',
      baselineSpeedKmh: base.twoWheelerAvgSpeedKmh,
      modifiedSpeedKmh: mod.twoWheelerAvgSpeedKmh,
      travelTimeDeltaPct: ttDelta(base.twoWheelerAvgSpeedKmh, mod.twoWheelerAvgSpeedKmh),
      note: '45–52% of Indian arterial volume; sensitive to kerbside friction',
    },
    {
      mode: 'Auto-Rickshaws & Metro Feeders',
      category: 'auto_rickshaw',
      baselineSpeedKmh: Number((base.avgVehicleSpeedKmh * 0.92).toFixed(1)),
      modifiedSpeedKmh: Number((mod.avgVehicleSpeedKmh * (hasFootpath ? 0.96 : 0.91)).toFixed(1)),
      travelTimeDeltaPct: ttDelta(
        base.avgVehicleSpeedKmh * 0.92,
        mod.avgVehicleSpeedKmh * (hasFootpath ? 0.96 : 0.91)
      ),
      note: hasFootpath
        ? 'Organised pick-up bays reduce abrupt stopping along kerbs'
        : 'Subject to junction queue spillback',
    },
    {
      mode: 'Private Cars & Taxis',
      category: 'car',
      baselineSpeedKmh: base.avgVehicleSpeedKmh,
      modifiedSpeedKmh: mod.avgVehicleSpeedKmh,
      travelTimeDeltaPct: ttDelta(base.avgVehicleSpeedKmh, mod.avgVehicleSpeedKmh),
      note:
        mod.avgVehicleSpeedKmh < base.avgVehicleSpeedKmh
          ? 'General lane reallocation increases peak private-car travel time'
          : 'Smoother junction phasing improves corridor progression',
    },
    {
      mode: 'Pedestrians & Cyclists',
      category: 'pedestrian',
      baselineSpeedKmh: 4.4,
      modifiedSpeedKmh: hasFootpath ? 4.9 : 4.4,
      travelTimeDeltaPct: hasFootpath ? -11.4 : 0,
      note: `Pedestrian safety index ${base.pedestrianSafetyScore} → ${mod.pedestrianSafetyScore}/100`,
    },
  ];
}

function buildRoadImpacts(
  network: CityNetwork,
  baseline: Record<string, TrafficFlow>,
  modified: Record<string, TrafficFlow>,
  roadModsMap: Map<string, Intervention[]>,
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
        reason = 'Restricted to private vehicles; through traffic diverted to parallel roads';
      } else if (mods.some((mod) => mod.type === 'bus_lane')) {
        impactType = m.congestionScore > b.congestionScore + 0.08 ? 'mixed' : 'positive';
        reason = `Dedicated bus lane (+${Math.round(((m.busSpeedKmh - b.busSpeedKmh) / Math.max(1, b.busSpeedKmh)) * 100)}% bus speed; reduced private carriageway)`;
      } else if (mods.some((mod) => mod.type === 'footpath_improvement')) {
        impactType = 'positive';
        reason = 'Continuous footpaths & auto bays reduce kerbside friction and improve crossing safety';
      } else if (spill > 80) {
        impactType = 'negative';
        reason = `Absorbing +${Math.round(spill)} vehicles/hr spillover from adjacent corridor changes`;
      } else if (mods.some((mod) => mod.type === 'speed_limit')) {
        impactType = m.hasParkingRestriction ? 'positive' : deltaTT > 4 ? 'mixed' : 'positive';
        reason = m.hasParkingRestriction
          ? `Parking restriction + ${m.effectiveSpeedLimitKmh} km/h limit recover carriageway width`
          : `Speed limit calmed to ${m.effectiveSpeedLimitKmh} km/h for pedestrian safety`;
      } else if (deltaTT < -3) {
        impactType = 'positive';
        reason = 'Reduced queue delay from junction signal retiming / redesign';
      } else if (deltaTT > 3.5) {
        impactType = 'negative';
        reason = 'Longer cross-street wait from signal green-split reallocation';
      }

      return {
        roadId: road.id,
        roadName: road.name,
        locality: road.locality,
        roadType: road.roadType,
        baselineVolume: b.volumeVph,
        modifiedVolume: m.volumeVph,
        baselinePcu: b.pcuPerHour,
        modifiedPcu: m.pcuPerHour,
        baselineSpeed: b.avgSpeedKmh,
        modifiedSpeed: m.avgSpeedKmh,
        baselineCongestion: Math.round(b.congestionScore * 100),
        modifiedCongestion: Math.round(m.congestionScore * 100),
        levelOfService: m.levelOfService,
        deltaTravelTimePct: Number(deltaTT.toFixed(1)),
        impactType,
        reason,
      };
    })
    .sort(
      (a, b) =>
        Math.abs(b.modifiedCongestion - b.baselineCongestion) -
        Math.abs(a.modifiedCongestion - a.baselineCongestion)
    );
}

function buildHourlySeries(
  network: CityNetwork,
  activeMods: Intervention[]
): HourlyTrafficPoint[] {
  const hours = [6, 7, 8, 9, 10, 12, 14, 16, 17, 18, 19, 20, 22];
  const hasClosures = activeMods.some((m) => m.type === 'road_closure');
  const busLanes = activeMods.filter((m) => m.type === 'bus_lane').length;
  const signalMods = activeMods.filter(
    (m) => m.type === 'signal_timing' || m.type === 'junction_redesign'
  ).length;
  const speedMods = activeMods.filter((m) => m.type === 'speed_limit').length;

  const baseSum = network.roads.reduce((s, r) => s + r.baseVolumeVph, 0);
  const baseAvgSpeed =
    network.roads.reduce((s, r) => s + r.baseSpeedKmh, 0) / Math.max(1, network.roads.length);

  return hours.map((h) => {
    const f = getTimeDemandFactor(h * 60);
    const baselineVolume = Math.round(baseSum * f);
    const modVolMultiplier = 1 - (hasClosures ? 0.045 : 0) - busLanes * 0.025 - speedMods * 0.01;
    const modifiedVolume = Math.round(baselineVolume * Math.max(0.76, modVolMultiplier));

    const peakStress = Math.max(0, f - 0.85);
    const baselineSpeed = Number(Math.max(11, baseAvgSpeed * (1.14 - f * 0.34)).toFixed(1));
    const modSpeedDelta =
      signalMods * 1.45 -
      (hasClosures ? 1.8 + peakStress * 3.4 : 0) -
      busLanes * (0.65 + peakStress * 1.1) -
      speedMods * 0.7;
    const modifiedSpeed = Number(Math.max(9.5, baselineSpeed + modSpeedDelta).toFixed(1));

    const baselineTransitTime = Number(
      ((8.0 / Math.max(9, baselineSpeed * 0.76)) * 60 + 2.5).toFixed(1)
    );
    const transitSpeedGain = 1 + busLanes * 0.14 + signalMods * 0.06;
    const modifiedTransitTime = Number(
      ((8.0 / Math.max(10, baselineSpeed * 0.76 * transitSpeedGain)) * 60 + 2.2).toFixed(1)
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

function buildAssessmentNarrative(
  base: TrafficMetrics,
  mod: TrafficMetrics,
  roadImpacts: RoadImpactRecord[],
  activeMods: Intervention[]
) {
  const positiveFindings: string[] = [];
  const spilloverRisks: string[] = [];
  const recommendedMitigations: string[] = [];

  const transitDeltaPct =
    ((mod.publicTransportTravelTimeMin - base.publicTransportTravelTimeMin) /
      Math.max(1, base.publicTransportTravelTimeMin)) *
    100;
  const carTravelDeltaPct =
    ((mod.avgTravelTimeMin - base.avgTravelTimeMin) / Math.max(1, base.avgTravelTimeMin)) * 100;

  if (transitDeltaPct < -1) {
    positiveFindings.push(
      `Public bus corridor travel time drops by ${Math.abs(transitDeltaPct).toFixed(1)}% (${base.publicTransportTravelTimeMin} min → ${mod.publicTransportTravelTimeMin} min), improving schedule reliability for high-capacity routes.`
    );
  }
  if (mod.pedestrianSafetyScore > base.pedestrianSafetyScore + 2) {
    positiveFindings.push(
      `Pedestrian safety index rises from ${base.pedestrianSafetyScore} to ${mod.pedestrianSafetyScore}/100 due to wider footpaths, calmer speeds, and signalised crossings.`
    );
  }
  if (mod.avgIntersectionDelaySec < base.avgIntersectionDelaySec - 1) {
    positiveFindings.push(
      `Average junction delay falls from ${base.avgIntersectionDelaySec}s to ${mod.avgIntersectionDelaySec}s per vehicle across signalised approaches.`
    );
  }
  if (positiveFindings.length === 0) {
    positiveFindings.push(
      'Baseline network operates as calibrated; add interventions in Intervention Designer to test corridor policy outcomes.'
    );
  }

  const worsened = roadImpacts.filter((r) => r.impactType === 'negative').slice(0, 3);
  if (worsened.length > 0) {
    spilloverRisks.push(
      `Diverted private vehicles and two-wheelers raise V/C load on ${worsened
        .map((r) => `${r.roadName} (+${Math.max(1, r.modifiedCongestion - r.baselineCongestion)} pts)`)
        .join(', ')}.`
    );
    recommendedMitigations.push(
      `Enforce no-parking zones and synchronise signal green waves on ${worsened[0].roadName} before commissioning.`
    );
  }
  if (carTravelDeltaPct > 1) {
    spilloverRisks.push(
      `Mixed private-vehicle travel time increases by +${carTravelDeltaPct.toFixed(1)}% during peak hours where carriageway lanes are reallocated to buses or footpaths.`
    );
    recommendedMitigations.push(
      'Increase peak bus & metro feeder frequency by 15–20% to capture mode shift from private cars and two-wheelers.'
    );
  }
  if (activeMods.some((m) => m.type === 'bus_lane')) {
    recommendedMitigations.push(
      'Deploy automated ANPR enforcement cameras and physical bollards along bus lane merges to prevent two-wheeler encroachment.'
    );
  }
  if (spilloverRisks.length === 0) {
    spilloverRisks.push(
      'No severe secondary spillover detected at the evaluated timestamp; stress-test PM Peak (18:30 IST) before authority sign-off.'
    );
  }
  if (recommendedMitigations.length === 0) {
    recommendedMitigations.push(
      'Conduct a 2-week tactical urbanism trial with temporary cones before permanent civil works.'
    );
  }

  return { positiveFindings, spilloverRisks, recommendedMitigations };
}
