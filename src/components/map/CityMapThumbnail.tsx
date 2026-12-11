import React from 'react';
import type { CityNetwork } from '../../types/simulation';
import { getCongestionColor, getCongestionLevel } from '../../utils/formatters';

interface CityMapThumbnailProps {
  network: CityNetwork;
}

/**
 * Minimalist dark geospatial map preview rendered from the city's actual
 * Indian road coordinates, water bodies, transit corridors, and junctions.
 */
export const CityMapThumbnail: React.FC<CityMapThumbnailProps> = ({ network }) => {
  const [minLng, minLat] = network.bounds[0];
  const [maxLng, maxLat] = network.bounds[1];
  const width = 320;
  const height = 132;
  const padX = 24;
  const padY = 18;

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
    <div className="relative w-full h-[126px] bg-[#0B1016] overflow-hidden border-b border-[#253341]/70">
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
              stroke="#141F2B"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>

        <rect width={width} height={height} fill={`url(#grid-${network.cityId})`} />

        {/* Water features */}
        {(network.waterPolygons ?? []).map((poly, idx) => (
          <path
            key={`water-${idx}`}
            d={`${toPath(poly)} Z`}
            fill="#102132"
            stroke="#1A334B"
            strokeWidth="0.9"
          />
        ))}

        {/* Local street fabric */}
        {network.contextSegments.map((seg, idx) => (
          <path
            key={`ctx-${idx}`}
            d={toPath(seg)}
            fill="none"
            stroke="#1D2A38"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ))}

        {/* Major corridors */}
        {network.roads.map((road) => {
          const path = toPath(road.coordinates);
          const color = getCongestionColor(getCongestionLevel(road.baseCongestionScore));
          return (
            <g key={road.id}>
              <path
                d={path}
                fill="none"
                stroke="#080C11"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeOpacity="0.82"
              />
              {road.hasBusRoute && (
                <path
                  d={path}
                  fill="none"
                  stroke="#A78BFA"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                  transform="translate(0, 2.2)"
                />
              )}
            </g>
          );
        })}

        {/* Signalized junctions */}
        {network.intersections.map((node) => {
          const [cx, cy] = project(node.coordinates);
          return (
            <circle
              key={node.id}
              cx={cx}
              cy={cy}
              r={2.8}
              fill="#0B1016"
              stroke="#38BDF8"
              strokeWidth="1.25"
            />
          );
        })}
      </svg>

      {/* Subtle geospatial coordinate stamp */}
      <div className="absolute bottom-2 right-2.5 text-[10px] font-mono text-[#738496] bg-[#0B1016]/80 px-1.5 py-0.5 rounded-[3px] tabular-nums">
        {network.center[1].toFixed(2)}°N, {network.center[0].toFixed(2)}°E
      </div>
    </div>
  );
};
