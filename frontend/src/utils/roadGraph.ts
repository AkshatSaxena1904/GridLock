import type { DrawnRoadFeature } from '../store/useProjectStore';
import type { CityNetwork } from '../types/simulation';

export interface RoadGraphNode {
  id: string;
  coordinate: [number, number];
  kind: 'endpoint' | 'intersection';
  connectedEdgeIds: string[];
}

export interface RoadGraphEdge {
  id: string;
  sourceRoadId: string;
  fromNodeId: string;
  toNodeId: string;
  coordinates: [number, number][];
  lengthMeters: number;
  speedLimitKmh: number;
}

export interface RoadGraph {
  nodes: RoadGraphNode[];
  edges: RoadGraphEdge[];
}

const SNAP_EPSILON_DEG = 1e-5; // ~1.1 m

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

function polylineLengthMeters(coords: readonly [number, number][]): number {
  let total = 0;
  for (let i = 1; i < coords.length; i++) {
    total += haversineMeters(coords[i - 1]!, coords[i]!);
  }
  return Number(total.toFixed(1));
}

/**
 * Computes the intersection point of two 2D segments AB and CD.
 * Returns parametric t on AB, u on CD (both in [0, 1]), and the intersection [lng, lat].
 */
function intersectSegments(
  a: [number, number],
  b: [number, number],
  c: [number, number],
  d: [number, number]
): { t: number; u: number; point: [number, number] } | null {
  const rx = b[0] - a[0];
  const ry = b[1] - a[1];
  const sx = d[0] - c[0];
  const sy = d[1] - c[1];

  const denom = rx * sy - ry * sx;
  if (Math.abs(denom) < 1e-12) return null; // Parallel or collinear

  const qpx = c[0] - a[0];
  const qpy = c[1] - a[1];

  const t = (qpx * sy - qpy * sx) / denom;
  const u = (qpx * ry - qpy * rx) / denom;

  if (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6) {
    return null;
  }

  const clampedT = Math.max(0, Math.min(1, t));
  const clampedU = Math.max(0, Math.min(1, u));
  return {
    t: clampedT,
    u: clampedU,
    point: [a[0] + clampedT * rx, a[1] + clampedT * ry],
  };
}

interface RawSegment {
  roadId: string;
  segIndex: number;
  start: [number, number];
  end: [number, number];
}

/**
 * Converts user-drawn GeoJSON LineString roads into a topological graph with
 * nodes at road endpoints and geometric crossings where roads intersect.
 */
export function buildRoadGraph(roads: readonly DrawnRoadFeature[]): RoadGraph {
  const segments: RawSegment[] = [];
  for (const road of roads) {
    const coords = road.geometry.coordinates;
    for (let i = 0; i < coords.length - 1; i++) {
      segments.push({
        roadId: road.id,
        segIndex: i,
        start: coords[i]!,
        end: coords[i + 1]!,
      });
    }
  }

  // Track split parameters t in (0, 1) per segment
  const splitsPerSegment = new Map<number, number[]>();
  const crossingCoords: [number, number][] = [];

  for (let i = 0; i < segments.length; i++) {
    const s1 = segments[i]!;
    for (let j = i + 1; j < segments.length; j++) {
      const s2 = segments[j]!;
      // Skip consecutive segments of the same polyline (already joined at vertex)
      if (s1.roadId === s2.roadId && Math.abs(s1.segIndex - s2.segIndex) <= 1) {
        continue;
      }
      const hit = intersectSegments(s1.start, s1.end, s2.start, s2.end);
      if (!hit) continue;

      crossingCoords.push(hit.point);
      if (hit.t > 1e-5 && hit.t < 1 - 1e-5) {
        const list = splitsPerSegment.get(i) ?? [];
        list.push(hit.t);
        splitsPerSegment.set(i, list);
      }
      if (hit.u > 1e-5 && hit.u < 1 - 1e-5) {
        const list = splitsPerSegment.get(j) ?? [];
        list.push(hit.u);
        splitsPerSegment.set(j, list);
      }
    }
  }

  // Node registry with spatial deduplication
  const nodes: RoadGraphNode[] = [];
  const getOrCreateNode = (
    coord: [number, number],
    isCrossing: boolean
  ): RoadGraphNode => {
    for (const existing of nodes) {
      const dx = existing.coordinate[0] - coord[0];
      const dy = existing.coordinate[1] - coord[1];
      if (dx * dx + dy * dy <= SNAP_EPSILON_DEG * SNAP_EPSILON_DEG) {
        if (isCrossing) existing.kind = 'intersection';
        return existing;
      }
    }
    const node: RoadGraphNode = {
      id: `gnode-${nodes.length + 1}`,
      coordinate: coord,
      kind: isCrossing ? 'intersection' : 'endpoint',
      connectedEdgeIds: [],
    };
    nodes.push(node);
    return node;
  };

  const isCrossingPoint = (coord: [number, number]): boolean =>
    crossingCoords.some(
      (c) =>
        (c[0] - coord[0]) ** 2 + (c[1] - coord[1]) ** 2 <=
        SNAP_EPSILON_DEG * SNAP_EPSILON_DEG
    );

  // Build split polylines and edges per road
  const edges: RoadGraphEdge[] = [];
  let segCursor = 0;

  for (const road of roads) {
    const coords = road.geometry.coordinates;
    if (coords.length < 2) continue;

    // Expand road coordinates with interior intersection points
    const expanded: [number, number][] = [coords[0]!];
    for (let i = 0; i < coords.length - 1; i++) {
      const seg = segments[segCursor]!;
      const rawSplits = splitsPerSegment.get(segCursor) ?? [];
      const sortedSplits = [...rawSplits].sort((a, b) => a - b);

      let lastT = 0;
      for (const t of sortedSplits) {
        if (t - lastT < 1e-5) continue;
        lastT = t;
        expanded.push([
          seg.start[0] + t * (seg.end[0] - seg.start[0]),
          seg.start[1] + t * (seg.end[1] - seg.start[1]),
        ]);
      }
      expanded.push(seg.end);
      segCursor++;
    }

    // Split expanded polyline at endpoints and crossing points into graph edges
    let edgeCoords: [number, number][] = [expanded[0]!];
    let fromNode = getOrCreateNode(expanded[0]!, isCrossingPoint(expanded[0]!));

    for (let k = 1; k < expanded.length; k++) {
      const pt = expanded[k]!;
      edgeCoords.push(pt);
      const isLast = k === expanded.length - 1;
      const crossing = isCrossingPoint(pt);

      if (isLast || crossing) {
        const toNode = getOrCreateNode(pt, crossing);
        if (fromNode.id !== toNode.id && edgeCoords.length >= 2) {
          const edgeId = `gedge-${edges.length + 1}`;
          edges.push({
            id: edgeId,
            sourceRoadId: road.id,
            fromNodeId: fromNode.id,
            toNodeId: toNode.id,
            coordinates: edgeCoords,
            lengthMeters: polylineLengthMeters(edgeCoords),
            speedLimitKmh: road.properties.speedLimitKmh ?? 50,
          });
          fromNode.connectedEdgeIds.push(edgeId);
          toNode.connectedEdgeIds.push(edgeId);
        }
        fromNode = toNode;
        edgeCoords = [pt];
      }
    }
  }

  for (const node of nodes) {
    if (node.connectedEdgeIds.length >= 3) {
      node.kind = 'intersection';
    }
  }

  return { nodes, edges };
}

/**
 * Converts a city's base road network into a RoadGraph for car pathfinding,
 * snapping road endpoints to nearby intersections or shared coordinates.
 */
export function buildCityRoadGraph(network: CityNetwork): RoadGraph {
  const nodes: RoadGraphNode[] = [];
  const edges: RoadGraphEdge[] = [];

  const getOrCreateCityNode = (coord: [number, number]): RoadGraphNode => {
    for (const inter of network.intersections) {
      const dx = inter.coordinates[0] - coord[0];
      const dy = inter.coordinates[1] - coord[1];
      if (dx * dx + dy * dy <= 0.0006 * 0.0006) {
        const existing = nodes.find((n) => n.id === inter.id);
        if (existing) return existing;
        const created: RoadGraphNode = {
          id: inter.id,
          coordinate: inter.coordinates,
          kind: 'intersection',
          connectedEdgeIds: [],
        };
        nodes.push(created);
        return created;
      }
    }
    for (const existing of nodes) {
      const dx = existing.coordinate[0] - coord[0];
      const dy = existing.coordinate[1] - coord[1];
      if (dx * dx + dy * dy <= 0.0002 * 0.0002) {
        return existing;
      }
    }
    const node: RoadGraphNode = {
      id: `city-node-${nodes.length + 1}`,
      coordinate: coord,
      kind: 'endpoint',
      connectedEdgeIds: [],
    };
    nodes.push(node);
    return node;
  };

  for (const road of network.roads) {
    if (road.coordinates.length < 2) continue;
    const fromNode = getOrCreateCityNode(road.coordinates[0]!);
    const toNode = getOrCreateCityNode(road.coordinates[road.coordinates.length - 1]!);
    if (fromNode.id === toNode.id) continue;

    const edgeId = `city-edge-${road.id}`;
    edges.push({
      id: edgeId,
      sourceRoadId: road.id,
      fromNodeId: fromNode.id,
      toNodeId: toNode.id,
      coordinates: road.coordinates,
      lengthMeters: road.lengthMeters,
      speedLimitKmh: road.speedLimitKmh,
    });
    fromNode.connectedEdgeIds.push(edgeId);
    toNode.connectedEdgeIds.push(edgeId);
  }

  return { nodes, edges };
}
