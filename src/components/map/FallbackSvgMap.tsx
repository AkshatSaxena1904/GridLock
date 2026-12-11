import React from 'react';
import type { CityNetwork } from '../../types/simulation';
import type { MapLayerId, TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import { getCongestionColor } from '../../utils/formatters';

interface FallbackSvgMapProps {
  network: CityNetwork;
  roadStates: Record<string, TrafficFlow>;
  layerVisible: Record<MapLayerId, boolean>;
  selectedTarget: SelectedTarget | null;
  onSelectTarget: (target: SelectedTarget) => void;
  onHoverName: (name: string | null) => void;
  zoom: number;
}

export const FallbackSvgMap: React.FC<FallbackSvgMapProps> = ({
  network,
  roadStates,
  layerVisible,
  selectedTarget,
  onSelectTarget,
  onHoverName,
  zoom,
}) => {
  const [minLng, minLat] = network.bounds[0];
  const [maxLng, maxLat] = network.bounds[1];
  const width = 1000;
  const height = 700;
  const pad = 55;

  const project = ([lng, lat]: [number, number]): [number, number] => {
    const x =
      pad + ((lng - minLng) / Math.max(0.0001, maxLng - minLng)) * (width - pad * 2);
    const y =
      height -
      pad -
      ((lat - minLat) / Math.max(0.0001, maxLat - minLat)) * (height - pad * 2);
    return [x, y];
  };

  const toPath = (coords: [number, number][]) =>
    coords
      .map((c, idx) => {
        const [x, y] = project(c);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const scale = Math.max(0.75, Math.min(1.8, 1 + (zoom - network.zoom) * 0.18));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full bg-[#0B1016]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="gis-grid-fallback" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#141F2B" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="url(#gis-grid-fallback)" />

      <g
        transform={`translate(${width / 2}, ${height / 2}) scale(${scale}) translate(${-width / 2}, ${-height / 2})`}
      >
        {(network.waterPolygons ?? []).map((poly, idx) => (
          <path
            key={`water-${idx}`}
            d={`${toPath(poly)} Z`}
            fill="#102132"
            stroke="#1A334B"
            strokeWidth="1"
          />
        ))}

        {network.contextSegments.map((seg, idx) => (
          <path
            key={`ctx-${idx}`}
            d={toPath(seg)}
            fill="none"
            stroke="#1D2A38"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {layerVisible.metroCorridors &&
          (network.metroAlignments ?? []).map((line, idx) => (
            <path
              key={`metro-${idx}`}
              d={toPath(line.coordinates)}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.4"
              strokeDasharray="8 6"
              strokeOpacity="0.72"
            />
          ))}

        {layerVisible.roadNetwork &&
          network.roads.map((road) => {
            const st = roadStates[road.id];
            const isSelected =
              selectedTarget?.type === 'road' && selectedTarget.id === road.id;
            const d = toPath(road.coordinates);
            const color =
              layerVisible.trafficCongestion && st
                ? getCongestionColor(st.congestionLevel)
                : '#475569';

            return (
              <g
                key={road.id}
                className="cursor-pointer"
                onClick={() => onSelectTarget({ type: 'road', id: road.id })}
                onMouseEnter={() => onHoverName(road.name)}
                onMouseLeave={() => onHoverName(null)}
              >
                <path d={d} fill="none" stroke="transparent" strokeWidth="18" />
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="13"
                    strokeOpacity="0.28"
                    strokeLinecap="round"
                  />
                )}
                <path
                  d={d}
                  fill="none"
                  stroke="#080C11"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                {st?.isClosed && layerVisible.roadClosures ? (
                  <path
                    d={d}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="5"
                    strokeDasharray="8 6"
                  />
                ) : (
                  <path
                    d={d}
                    fill="none"
                    stroke={color}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeOpacity="0.92"
                  />
                )}
                {layerVisible.busRoutes && (road.hasBusRoute || st?.hasDedicatedBusLane) && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth={st?.hasDedicatedBusLane ? '2.6' : '1.4'}
                    strokeDasharray={st?.hasDedicatedBusLane ? undefined : '4 4'}
                    transform="translate(0, 4)"
                  />
                )}
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}

        {layerVisible.trafficSignals &&
          network.intersections.map((node) => {
            const [cx, cy] = project(node.coordinates);
            const isSelected =
              selectedTarget?.type === 'intersection' && selectedTarget.id === node.id;
            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onClick={() => onSelectTarget({ type: 'intersection', id: node.id })}
                onMouseEnter={() => onHoverName(node.name)}
                onMouseLeave={() => onHoverName(null)}
              >
                <circle cx={cx} cy={cy} r={14} fill="transparent" />
                {isSelected && (
                  <circle cx={cx} cy={cy} r={12} fill="#38BDF8" fillOpacity="0.25" />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 7.5 : 5.5}
                  fill={isSelected ? '#38BDF8' : '#0B1016'}
                  stroke={
                    isSelected
                      ? '#E7EDF4'
                      : node.signalTiming.transitSignalPriority
                        ? '#A78BFA'
                        : '#22C55E'
                  }
                  strokeWidth="2"
                />
              </g>
            );
          })}
      </g>
    </svg>
  );
};
