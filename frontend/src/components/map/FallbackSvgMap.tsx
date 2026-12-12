import React from 'react';
import type { CityNetwork } from '../../types/simulation';
import type { MapLayerId, TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import { useProjectStore } from '../../store/useProjectStore';
import { getCongestionColor, getThemeColor } from '../../utils/formatters';

interface FallbackSvgMapProps {
  network: CityNetwork;
  roadStates: Record<string, TrafficFlow>;
  layerVisible: Record<MapLayerId, boolean>;
  selectedTarget: SelectedTarget | null;
  onSelectTarget: (target: SelectedTarget) => void;
  zoom: number;
}

export const FallbackSvgMap: React.FC<FallbackSvgMapProps> = ({
  network,
  roadStates,
  layerVisible,
  selectedTarget,
  onSelectTarget,
  zoom,
}) => {
  const drawnRoads = useProjectStore((s) => s.drawnRoads);
  const drawnRoadGraph = useProjectStore((s) => s.drawnRoadGraph);
  const isDrawingRoad = useProjectStore((s) => s.isDrawingRoad);
  const draftRoadPoints = useProjectStore((s) => s.draftRoadPoints);
  const addDraftRoadPoint = useProjectStore((s) => s.addDraftRoadPoint);
  const finishDrawingRoad = useProjectStore((s) => s.finishDrawingRoad);
  const placedSignals = useProjectStore((s) => s.placedSignals);
  const isPlacingSignal = useProjectStore((s) => s.isPlacingSignal);
  const placeSignalAt = useProjectStore((s) => s.placeSignalAt);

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
  const accent = getThemeColor('--color-accent');
  const flowFree = getThemeColor('--color-flow-free');
  const flowCongested = getThemeColor('--color-flow-congested');
  const roadBase = getThemeColor('--color-map-road-base');
  const casing = getThemeColor('--color-map-casing');
  const bgMain = getThemeColor('--color-bg-main');
  const textPrimary = getThemeColor('--color-text-primary');

  const unproject = (x: number, y: number): [number, number] => {
    const lng = minLng + ((x - pad) / (width - pad * 2)) * Math.max(0.0001, maxLng - minLng);
    const lat =
      minLat + ((height - pad - y) / (height - pad * 2)) * Math.max(0.0001, maxLat - minLat);
    return [lng, lat];
  };

  const getSvgCoord = (e: React.MouseEvent<SVGSVGElement>): [number, number] => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const y = ((e.clientY - rect.top) / rect.height) * height;
    const unscaledX = (x - width / 2) / scale + width / 2;
    const unscaledY = (y - height / 2) / scale + height / 2;
    return unproject(unscaledX, unscaledY);
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full h-full bg-bg-main ${isDrawingRoad || isPlacingSignal ? 'cursor-crosshair' : ''}`}
      preserveAspectRatio="xMidYMid slice"
      onClick={(e) => {
        if (isDrawingRoad) {
          addDraftRoadPoint(getSvgCoord(e));
        } else if (isPlacingSignal) {
          placeSignalAt(network.cityId, getSvgCoord(e));
        }
      }}
      onDoubleClick={(e) => {
        if (!isDrawingRoad) return;
        e.preventDefault();
        addDraftRoadPoint(getSvgCoord(e));
        finishDrawingRoad(network.cityId);
      }}
    >
      <defs>
        <pattern id="gis-grid-fallback" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-map-grid)" strokeWidth="1" />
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
            fill="var(--color-map-water)"
            stroke="var(--color-map-context)"
            strokeWidth="1"
          />
        ))}

        {network.contextSegments.map((seg, idx) => (
          <path
            key={`ctx-${idx}`}
            d={toPath(seg)}
            fill="none"
            stroke="var(--color-map-context)"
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
              stroke={accent}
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
                : roadBase;

            return (
              <g
                key={road.id}
                className="cursor-pointer"
                onClick={() => onSelectTarget({ type: 'road', id: road.id })}
              >
                <path d={d} fill="none" stroke="transparent" strokeWidth="18" />
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke={accent}
                    strokeWidth="13"
                    strokeOpacity="0.28"
                    strokeLinecap="round"
                  />
                )}
                <path
                  d={d}
                  fill="none"
                  stroke={casing}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                {st?.isClosed && layerVisible.roadClosures ? (
                  <path
                    d={d}
                    fill="none"
                    stroke={flowCongested}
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
                    stroke={accent}
                    strokeWidth={st?.hasDedicatedBusLane ? '2.6' : '1.4'}
                    strokeDasharray={st?.hasDedicatedBusLane ? undefined : '4 4'}
                    transform="translate(0, 4)"
                  />
                )}
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke={accent}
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
              >
                <circle cx={cx} cy={cy} r={14} fill="transparent" />
                {isSelected && (
                  <circle cx={cx} cy={cy} r={12} fill={accent} fillOpacity="0.25" />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 7.5 : 5.5}
                  fill={isSelected ? accent : bgMain}
                  stroke={
                    isSelected
                      ? textPrimary
                      : node.signalTiming.transitSignalPriority
                        ? accent
                        : flowFree
                  }
                  strokeWidth="2"
                />
              </g>
            );
          })}

        {/* User-drawn GeoJSON LineString roads (glowing line layer) */}
        {drawnRoads
          .filter((r) => r.properties.cityId === network.cityId)
          .map((road) => {
            const d = toPath(road.geometry.coordinates);
            return (
              <g key={road.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={accent}
                  strokeWidth="12"
                  strokeOpacity="0.32"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={accent}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

        {drawnRoadGraph.nodes.map((node) => {
          const [cx, cy] = project(node.coordinate);
          const isCrossing = node.kind === 'intersection';
          return (
            <circle
              key={node.id}
              cx={cx}
              cy={cy}
              r={isCrossing ? 6 : 4}
              fill={isCrossing ? flowFree : bgMain}
              stroke={isCrossing ? textPrimary : accent}
              strokeWidth="2"
            />
          );
        })}

        {draftRoadPoints.length >= 2 && (
          <path
            d={toPath(draftRoadPoints)}
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
        )}

        {draftRoadPoints.map((pt, idx) => {
          const [cx, cy] = project(pt);
          return (
            <circle
              key={`draft-pt-${idx}`}
              cx={cx}
              cy={cy}
              r={4.5}
              fill={bgMain}
              stroke={accent}
              strokeWidth="2"
            />
          );
        })}

        {placedSignals
          .filter((s) => s.cityId === network.cityId)
          .map((sig) => {
            const [cx, cy] = project(sig.coordinate);
            const phase = (Date.now() / 1000 + sig.phaseOffsetSec) % sig.cycleLengthSec;
            const nsGreen = phase < sig.greenSplitSec;
            const color = nsGreen ? flowFree : flowCongested;
            return (
              <g key={sig.id}>
                <circle cx={cx} cy={cy} r={11} fill={color} fillOpacity="0.28" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={6}
                  fill={color}
                  stroke={textPrimary}
                  strokeWidth="2"
                />
              </g>
            );
          })}
      </g>
    </svg>
  );
};
