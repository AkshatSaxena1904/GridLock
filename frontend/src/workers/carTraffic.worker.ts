export interface WorkerGraphNode {
  id: string;
  coordinate: [number, number];
}

export interface WorkerGraphEdge {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  coordinates: [number, number][];
  lengthMeters: number;
  speedLimitKmh: number;
  oneWay?: boolean;
  closed?: boolean;
}

export interface WorkerSignal {
  id: string;
  coordinate: [number, number];
  cycleLengthSec: number;
  greenSplitSec: number;
  phaseOffsetSec: number;
}

type WorkerInMessage =
  | {
      type: 'SET_GRAPH';
      nodes: WorkerGraphNode[];
      edges: WorkerGraphEdge[];
      carCount?: number;
    }
  | {
      type: 'SET_CAR_COUNT';
      carCount: number;
    }
  | {
      type: 'SET_SIGNALS';
      signals: WorkerSignal[];
    }
  | {
      type: 'SET_RUNNING';
      running: boolean;
    };

interface AdjEdge {
  toNodeId: string;
  lengthMeters: number;
  speedLimitMps: number;
  coordinates: [number, number][];
}

interface CarAgent {
  polyline: [number, number][];
  segmentSpeedMps: number[];
  cumDistMeters: number[];
  totalLengthMeters: number;
  distanceMeters: number;
  currentSpeedMps: number;
  preferredFactor: number;
  position: [number, number];
  headingX: number;
  headingY: number;
  tripElapsedSec: number;
  currentNodeId: string;
  targetNodeId: string;
}

const workerScope = self as unknown as {
  postMessage: (message: unknown, transfer: Transferable[]) => void;
  onmessage: ((event: MessageEvent<WorkerInMessage>) => void) | null;
};

const DEFAULT_CAR_COUNT = 64;
const FRAME_INTERVAL_MS = 16; // ~60fps
const MAX_SPEED_MPS = 22; // ~80 km/h upper bound for A* heuristic
const HEADWAY_DETECT_M = 45;
const SAFE_GAP_M = 12;
const LATERAL_CORRIDOR_M = 10;
const MAX_ACCEL_MPS2 = 4.0;
const MAX_DECEL_MPS2 = 7.5;
const SIGNAL_DETECT_M = 36;
const SIGNAL_STOP_LINE_M = 10;

let nodeMap = new Map<string, WorkerGraphNode>();
let nodeIds: string[] = [];
let adjacency = new Map<string, AdjEdge[]>();
let signals: WorkerSignal[] = [];
let cars: CarAgent[] = [];
let completedTripDurationsSec: number[] = [];
let targetCarCount = DEFAULT_CAR_COUNT;
let isRunning = true;
let lastTickMs = performance.now();
let lastTelemetryMs = 0;
let timerId: ReturnType<typeof setInterval> | null = null;

function haversineMeters(a: [number, number], b: [number, number]): number {
  const R = 6_371_000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const lat1 = toRad(a[1]);
  const lat2 = toRad(b[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function toLocalMetersOffset(
  origin: [number, number],
  target: [number, number]
): [number, number] {
  const latRad = (origin[1] * Math.PI) / 180;
  const dx = (target[0] - origin[0]) * 111_320 * Math.cos(latRad);
  const dy = (target[1] - origin[1]) * 110_540;
  return [dx, dy];
}

/**
 * A* shortest-travel-time search over the road graph using per-road speed limits.
 */
function findPathAStar(
  startId: string,
  goalId: string
): { polyline: [number, number][]; segmentSpeedMps: number[] } | null {
  if (startId === goalId) return null;
  const goalNode = nodeMap.get(goalId);
  const startNode = nodeMap.get(startId);
  if (!goalNode || !startNode) return null;

  const gScore = new Map<string, number>([[startId, 0]]);
  const fScore = new Map<string, number>([
    [startId, haversineMeters(startNode.coordinate, goalNode.coordinate) / MAX_SPEED_MPS],
  ]);
  const cameFrom = new Map<
    string,
    { prevNodeId: string; coords: [number, number][]; speedMps: number }
  >();
  const openSet = new Set<string>([startId]);
  const closedSet = new Set<string>();

  while (openSet.size > 0) {
    let current = '';
    let bestF = Infinity;
    for (const id of openSet) {
      const f = fScore.get(id) ?? Infinity;
      if (f < bestF) {
        bestF = f;
        current = id;
      }
    }

    if (!current) break;
    if (current === goalId) {
      const steps: { coords: [number, number][]; speedMps: number }[] = [];
      let cursor = goalId;
      while (cursor !== startId) {
        const step = cameFrom.get(cursor);
        if (!step) break;
        steps.push({ coords: step.coords, speedMps: step.speedMps });
        cursor = step.prevNodeId;
      }
      steps.reverse();

      const polyline: [number, number][] = [];
      const segmentSpeedMps: number[] = [];
      for (const st of steps) {
        for (let i = 0; i < st.coords.length; i++) {
          if (polyline.length > 0 && i === 0) continue;
          polyline.push(st.coords[i]!);
          if (polyline.length >= 2 && (i > 0 || steps.length > 0)) {
            if (segmentSpeedMps.length < polyline.length - 1) {
              segmentSpeedMps.push(st.speedMps);
            }
          }
        }
      }
      return polyline.length >= 2 ? { polyline, segmentSpeedMps } : null;
    }

    openSet.delete(current);
    closedSet.add(current);

    const neighbors = adjacency.get(current) ?? [];
    const currentG = gScore.get(current) ?? Infinity;

    for (const edge of neighbors) {
      if (closedSet.has(edge.toNodeId)) continue;
      const edgeTimeSec = Math.max(1, edge.lengthMeters) / edge.speedLimitMps;
      const tentativeG = currentG + edgeTimeSec;
      if (tentativeG < (gScore.get(edge.toNodeId) ?? Infinity)) {
        cameFrom.set(edge.toNodeId, {
          prevNodeId: current,
          coords: edge.coordinates,
          speedMps: edge.speedLimitMps,
        });
        gScore.set(edge.toNodeId, tentativeG);
        const nNode = nodeMap.get(edge.toNodeId);
        const h = nNode
          ? haversineMeters(nNode.coordinate, goalNode.coordinate) / MAX_SPEED_MPS
          : 0;
        fScore.set(edge.toNodeId, tentativeG + h);
        openSet.add(edge.toNodeId);
      }
    }
  }

  return null;
}

function buildCumDistances(polyline: [number, number][]): {
  cumDistMeters: number[];
  totalLengthMeters: number;
} {
  const cumDistMeters = [0];
  let total = 0;
  for (let i = 1; i < polyline.length; i++) {
    total += haversineMeters(polyline[i - 1]!, polyline[i]!);
    cumDistMeters.push(total);
  }
  return { cumDistMeters, totalLengthMeters: total };
}

function sampleCarKinematics(car: CarAgent): {
  position: [number, number];
  headingX: number;
  headingY: number;
  roadSpeedLimitMps: number;
} {
  const { polyline, cumDistMeters, distanceMeters, segmentSpeedMps } = car;
  const clamped = Math.max(0, Math.min(car.totalLengthMeters, distanceMeters));

  for (let i = 1; i < cumDistMeters.length; i++) {
    const d1 = cumDistMeters[i]!;
    if (clamped <= d1 || i === cumDistMeters.length - 1) {
      const d0 = cumDistMeters[i - 1]!;
      const span = Math.max(0.001, d1 - d0);
      const t = Math.max(0, Math.min(1, (clamped - d0) / span));
      const a = polyline[i - 1]!;
      const b = polyline[i]!;
      const [dx, dy] = toLocalMetersOffset(a, b);
      const len = Math.hypot(dx, dy) || 1;
      return {
        position: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        headingX: dx / len,
        headingY: dy / len,
        roadSpeedLimitMps: segmentSpeedMps[i - 1] ?? 13.8,
      };
    }
  }
  return {
    position: polyline[0]!,
    headingX: 1,
    headingY: 0,
    roadSpeedLimitMps: segmentSpeedMps[0] ?? 13.8,
  };
}

function pickRandomNodeId(excludeId?: string): string | null {
  if (nodeIds.length < 2) return null;
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = nodeIds[Math.floor(Math.random() * nodeIds.length)]!;
    if (candidate !== excludeId) return candidate;
  }
  return nodeIds.find((id) => id !== excludeId) ?? null;
}

function spawnCar(preferredStartId?: string): CarAgent | null {
  if (nodeIds.length < 2) return null;

  for (let attempt = 0; attempt < 12; attempt++) {
    const startId = preferredStartId ?? pickRandomNodeId();
    if (!startId) return null;
    const goalId = pickRandomNodeId(startId);
    if (!goalId) return null;

    const path = findPathAStar(startId, goalId);
    if (!path) {
      preferredStartId = undefined;
      continue;
    }

    const { cumDistMeters, totalLengthMeters } = buildCumDistances(path.polyline);
    if (totalLengthMeters <= 1) continue;

    const initialDist = preferredStartId ? 0 : Math.random() * totalLengthMeters * 0.7;
    const agent: CarAgent = {
      polyline: path.polyline,
      segmentSpeedMps: path.segmentSpeedMps,
      cumDistMeters,
      totalLengthMeters,
      distanceMeters: initialDist,
      currentSpeedMps: path.segmentSpeedMps[0] ?? 11,
      preferredFactor: 0.88 + Math.random() * 0.17,
      position: path.polyline[0]!,
      headingX: 1,
      headingY: 0,
      tripElapsedSec: initialDist / Math.max(1, path.segmentSpeedMps[0] ?? 11),
      currentNodeId: startId,
      targetNodeId: goalId,
    };
    const kin = sampleCarKinematics(agent);
    agent.position = kin.position;
    agent.headingX = kin.headingX;
    agent.headingY = kin.headingY;
    agent.currentSpeedMps = kin.roadSpeedLimitMps * agent.preferredFactor;
    return agent;
  }
  return null;
}

function isSignalGreenForHeading(
  signal: WorkerSignal,
  nowSec: number,
  headingX: number,
  headingY: number
): boolean {
  const cycle = Math.max(2, signal.cycleLengthSec);
  const phase = (nowSec + signal.phaseOffsetSec) % cycle;
  const nsGreen = phase < signal.greenSplitSec;
  const isNorthSouth = Math.abs(headingY) >= Math.abs(headingX);
  return isNorthSouth ? nsGreen : !nsGreen;
}

function computeCarFollowingDesiredSpeed(
  index: number,
  car: CarAgent,
  roadLimitMps: number,
  nowSec: number
): number {
  let desired = roadLimitMps * car.preferredFactor;

  // Check red traffic signals ahead
  for (const sig of signals) {
    const [dx, dy] = toLocalMetersOffset(car.position, sig.coordinate);
    const forward = dx * car.headingX + dy * car.headingY;
    if (forward <= SIGNAL_STOP_LINE_M * 0.5 || forward >= SIGNAL_DETECT_M) continue;

    const lateral = Math.abs(-dx * car.headingY + dy * car.headingX);
    if (lateral > 14) continue;

    if (!isSignalGreenForHeading(sig, nowSec, car.headingX, car.headingY)) {
      const stopRatio = Math.max(
        0,
        Math.min(1, (forward - SIGNAL_STOP_LINE_M) / (SIGNAL_DETECT_M - SIGNAL_STOP_LINE_M))
      );
      desired = Math.min(desired, desired * stopRatio * 0.8);
    }
  }

  let closestGap = HEADWAY_DETECT_M;
  let leaderSpeed = desired;

  for (let j = 0; j < cars.length; j++) {
    if (j === index) continue;
    const other = cars[j]!;

    // Must be moving in roughly the same direction (ignore oncoming traffic)
    const dirDot = car.headingX * other.headingX + car.headingY * other.headingY;
    if (dirDot < 0.72) continue;

    const [dx, dy] = toLocalMetersOffset(car.position, other.position);
    const forward = dx * car.headingX + dy * car.headingY;
    if (forward <= 0 || forward >= closestGap) continue;

    const lateral = Math.abs(-dx * car.headingY + dy * car.headingX);
    if (lateral > LATERAL_CORRIDOR_M) continue;

    closestGap = forward;
    leaderSpeed = other.currentSpeedMps;
  }

  if (closestGap >= HEADWAY_DETECT_M) return desired;

  const spacingRatio = Math.max(
    0,
    Math.min(1, (closestGap - SAFE_GAP_M) / (HEADWAY_DETECT_M - SAFE_GAP_M))
  );
  return Math.min(desired, leaderSpeed * 0.95 * spacingRatio + desired * 0.12 * spacingRatio);
}

function rebuildGraph(
  nodes: WorkerGraphNode[],
  edges: WorkerGraphEdge[],
  carCount: number
): void {
  nodeMap = new Map();
  adjacency = new Map();
  for (const node of nodes) {
    nodeMap.set(node.id, node);
    adjacency.set(node.id, []);
  }

  for (const edge of edges) {
    if (edge.closed || edge.coordinates.length < 2) continue;
    const speedLimitMps = Math.max(3, (edge.speedLimitKmh || 45) / 3.6);
    const fwd = adjacency.get(edge.fromNodeId);
    if (fwd) {
      fwd.push({
        toNodeId: edge.toNodeId,
        lengthMeters: edge.lengthMeters,
        speedLimitMps,
        coordinates: edge.coordinates,
      });
    }
    if (!edge.oneWay) {
      const rev = adjacency.get(edge.toNodeId);
      if (rev) {
        rev.push({
          toNodeId: edge.fromNodeId,
          lengthMeters: edge.lengthMeters,
          speedLimitMps,
          coordinates: [...edge.coordinates].reverse(),
        });
      }
    }
  }

  nodeIds = nodes
    .filter((n) => (adjacency.get(n.id)?.length ?? 0) > 0)
    .map((n) => n.id);

  targetCarCount = carCount;
  cars = [];
  completedTripDurationsSec = [];
  for (let i = 0; i < targetCarCount; i++) {
    const car = spawnCar();
    if (car) cars.push(car);
  }
}

function stepAndEmit(): void {
  const now = performance.now();
  const dtSec = Math.min(0.1, Math.max(0.001, (now - lastTickMs) / 1000));
  lastTickMs = now;

  if (cars.length === 0) {
    const emptyPos = new Float32Array(0);
    const emptyW = new Float32Array(0);
    workerScope.postMessage(
      { type: 'FRAME', positions: emptyPos, weights: emptyW, count: 0 },
      [emptyPos.buffer, emptyW.buffer]
    );
    return;
  }

  const positions = new Float32Array(cars.length * 2);
  const weights = new Float32Array(cars.length);
  const nowSec = Date.now() / 1000;
  let speedSumMps = 0;
  let congestionSum = 0;
  let estTripTimeSumSec = 0;

  for (let i = 0; i < cars.length; i++) {
    let car = cars[i]!;
    let roadLimitMps = 13.8;

    if (isRunning) {
      const kinBefore = sampleCarKinematics(car);
      car.position = kinBefore.position;
      car.headingX = kinBefore.headingX;
      car.headingY = kinBefore.headingY;
      roadLimitMps = kinBefore.roadSpeedLimitMps;

      const desiredSpeed = computeCarFollowingDesiredSpeed(
        i,
        car,
        roadLimitMps,
        nowSec
      );
      const dv = desiredSpeed - car.currentSpeedMps;
      const maxDv = dv >= 0 ? MAX_ACCEL_MPS2 * dtSec : MAX_DECEL_MPS2 * dtSec;
      car.currentSpeedMps = Math.max(
        0,
        car.currentSpeedMps + Math.sign(dv) * Math.min(Math.abs(dv), maxDv)
      );

      car.tripElapsedSec += dtSec;
      car.distanceMeters += car.currentSpeedMps * dtSec;
      if (car.distanceMeters >= car.totalLengthMeters) {
        completedTripDurationsSec.push(car.tripElapsedSec);
        if (completedTripDurationsSec.length > 30) {
          completedTripDurationsSec.shift();
        }
        const nextCar = spawnCar(car.targetNodeId) ?? spawnCar();
        if (nextCar) {
          car = nextCar;
          cars[i] = nextCar;
        } else {
          car.distanceMeters = 0;
          car.tripElapsedSec = 0;
        }
      } else {
        const kinAfter = sampleCarKinematics(car);
        car.position = kinAfter.position;
        car.headingX = kinAfter.headingX;
        car.headingY = kinAfter.headingY;
        roadLimitMps = kinAfter.roadSpeedLimitMps;
      }
    }

    const congestion01 = Math.max(
      0.08,
      Math.min(1, 1 - car.currentSpeedMps / Math.max(1, roadLimitMps))
    );
    speedSumMps += car.currentSpeedMps;
    congestionSum += congestion01;
    estTripTimeSumSec +=
      car.totalLengthMeters / Math.max(2, car.currentSpeedMps * 0.65 + roadLimitMps * 0.35);

    positions[i * 2] = car.position[0];
    positions[i * 2 + 1] = car.position[1];
    weights[i] = congestion01;
  }

  workerScope.postMessage(
    { type: 'FRAME', positions, weights, count: cars.length },
    [positions.buffer, weights.buffer]
  );

  if (now - lastTelemetryMs >= 750) {
    lastTelemetryMs = now;
    const avgTripTimeSec =
      completedTripDurationsSec.length > 0
        ? completedTripDurationsSec.reduce((a, b) => a + b, 0) /
          completedTripDurationsSec.length
        : estTripTimeSumSec / cars.length;

    workerScope.postMessage(
      {
        type: 'TELEMETRY',
        carsOnRoad: cars.length,
        avgTripTimeSec: Number(avgTripTimeSec.toFixed(1)),
        avgSpeedKmh: Number(((speedSumMps / cars.length) * 3.6).toFixed(1)),
        congestionPct: Math.round((congestionSum / cars.length) * 100),
      },
      []
    );
  }
}

function ensureLoopRunning(): void {
  if (timerId !== null) return;
  lastTickMs = performance.now();
  timerId = setInterval(stepAndEmit, FRAME_INTERVAL_MS);
}

function adjustCarCount(nextCount: number): void {
  targetCarCount = Math.max(4, nextCount);
  if (cars.length > targetCarCount) {
    cars.length = targetCarCount;
    return;
  }
  while (cars.length < targetCarCount) {
    const car = spawnCar();
    if (!car) break;
    cars.push(car);
  }
}

workerScope.onmessage = (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data;
  if (msg.type === 'SET_GRAPH') {
    rebuildGraph(msg.nodes, msg.edges, msg.carCount ?? targetCarCount);
    ensureLoopRunning();
    stepAndEmit();
  } else if (msg.type === 'SET_CAR_COUNT') {
    adjustCarCount(msg.carCount);
  } else if (msg.type === 'SET_SIGNALS') {
    signals = msg.signals;
  } else if (msg.type === 'SET_RUNNING') {
    isRunning = msg.running;
    lastTickMs = performance.now();
  }
};
