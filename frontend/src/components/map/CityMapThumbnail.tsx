import React from 'react';
import type { CityNetwork } from '../../types/simulation';
import { getCongestionColor, getCongestionLevel } from '../../utils/formatters';

interface CityMapThumbnailProps {
  network: CityNetwork;
}

export const CityMapThumbnail: React.FC<CityMapThumbnailProps> = ({ network }) => {
  const [minLng, minLat] = network.bounds[0];
  const [maxLng, maxLat] = network.bounds[1];
  const width = 320;
  const height = 110;
  const padX = 24;
  const padY = 16;

  const project = ([lng, lat]: [number, number]): [number, number] => {
    const x =
      padX + ((lng - minLng) / Math.max(0.0001, maxLng - minLng)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((lat - minLat) / Math.max(0.0001, maxLat - minLat)) * (height - padY * 2);
    return [x, y];
  };

  const toPath = (coords: [number, number][]) =>
    coords
      .map((c, idx) => {
        const [x, y] = project(c);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="relative w-full h-[104px] bg-bg-main overflow-hidden border-b border-border-subtle">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full block transition-transform duration-300 group-hover:scale-[1.03]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${network.cityId}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="var(--color-map-grid)"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>

        <rect width={width} height={height} fill={`url(#grid-${network.cityId})`} />

        {(network.waterPolygons ?? []).map((poly, idx) => (
          <path
            key={`water-${idx}`}
            d={`${toPath(poly)} Z`}
            fill="var(--color-map-water)"
            stroke="var(--color-map-context)"
            strokeWidth="0.9"
          />
        ))}

        {network.contextSegments.map((seg, idx) => (
          <path
            key={`ctx-${idx}`}
            d={toPath(seg)}
            fill="none"
            stroke="var(--color-map-context)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ))}

        {network.roads.map((road) => {
          const path = toPath(road.coordinates);
          const color = getCongestionColor(getCongestionLevel(road.baseCongestionScore));
          return (
            <g key={road.id}>
              <path
                d={path}
                fill="none"
                stroke="var(--color-map-casing)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </g>
          );
        })}

        {network.intersections.map((node) => {
          const [cx, cy] = project(node.coordinates);
          return (
            <circle
              key={node.id}
              cx={cx}
              cy={cy}
              r={2.8}
              fill="var(--color-bg-main)"
              stroke="var(--color-accent)"
              strokeWidth="1.25"
            />
          );
        })}
      </svg>
    </div>
  );
};
