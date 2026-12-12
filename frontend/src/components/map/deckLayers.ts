import { ScatterplotLayer } from '@deck.gl/layers';
import type { CityNetwork } from '../../types/simulation';
import type { TrafficFlow } from '../../types/traffic';
import { getCongestionColor, getThemeColor } from '../../utils/formatters';

interface FlowParticle {
  position: [number, number];
  color: [number, number, number, number];
  radius: number;
}

function interpolatePolyline(coords: [number, number][], t: number): [number, number] {
  if (coords.length === 0) return [0, 0];
  if (coords.length === 1) return coords[0];
  const segCount = coords.length - 1;
  const scaled = Math.max(0, Math.min(0.9999, t)) * segCount;
  const idx = Math.floor(scaled);
  const localT = scaled - idx;
  const a = coords[idx];
  const b = coords[Math.min(coords.length - 1, idx + 1)];
  return [a[0] + (b[0] - a[0]) * localT, a[1] + (b[1] - a[1]) * localT];
}

function hexToRgba(hex: string, alpha = 230): [number, number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length < 6) return [34, 211, 238, alpha];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b, alpha];
}

export function buildTrafficFlowLayer(
  network: CityNetwork,
  flows: Record<string, TrafficFlow>,
  tick: number
) {
  const particles: FlowParticle[] = [];
  const accentHex = getThemeColor('--color-accent');

  for (const road of network.roads) {
    const st = flows[road.id];
    if (!st || (st.isClosed && st.volumeVph === 0)) continue;

    const speedNorm = Math.max(0.25, st.avgSpeedKmh / 36);
    const count = Math.max(2, Math.min(7, Math.round(st.volumeVph / 620)));
    const baseColor = st.hasDedicatedBusLane
      ? hexToRgba(accentHex, 235)
      : hexToRgba(getCongestionColor(st.congestionLevel), 230);

    for (let i = 0; i < count; i++) {
      const offset = (tick * speedNorm + i / count) % 1;
      particles.push({
        position: interpolatePolyline(road.coordinates, offset),
        color: baseColor,
        radius: st.hasDedicatedBusLane ? 13 : 10,
      });
    }
  }

  return new ScatterplotLayer<FlowParticle>({
    id: 'gridlock-flow-particles',
    data: particles,
    getPosition: (d) => d.position,
    getFillColor: (d) => d.color,
    getRadius: (d) => d.radius,
    radiusUnits: 'meters',
    radiusMinPixels: 2.2,
    radiusMaxPixels: 5,
    pickable: false,
  });
}

/**
 * Renders A*-routed car agents from the Web Worker Float32Array buffer
 * using a deck.gl ScatterplotLayer at 60fps.
 */
export function buildCarAgentsLayer(
  positions: Float32Array,
  count: number,
  frameId: number
) {
  const carColor = hexToRgba(getThemeColor('--color-accent'), 245);
  const strokeColor = hexToRgba(getThemeColor('--color-text-primary'), 220);

  return new ScatterplotLayer<unknown>({
    id: 'gridlock-car-agents',
    data: { length: count },
    getPosition: (_d, info) => [
      positions[info.index * 2] ?? 0,
      positions[info.index * 2 + 1] ?? 0,
    ],
    getFillColor: carColor,
    getLineColor: strokeColor,
    stroked: true,
    lineWidthMinPixels: 1,
    getRadius: 15,
    radiusUnits: 'meters',
    radiusMinPixels: 3,
    radiusMaxPixels: 6.5,
    pickable: false,
    updateTriggers: {
      getPosition: frameId,
    },
  });
}
