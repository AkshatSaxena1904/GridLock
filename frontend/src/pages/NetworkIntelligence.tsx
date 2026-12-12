import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import { useProjectStore } from '../store/useProjectStore';
import {
  formatNumber,
  getCongestionColor,
  getCongestionLabel,
} from '../utils/formatters';
import { MapLayers } from '../components/map/MapLayers';
import { MapLegend } from '../components/map/MapLegend';

export const NetworkIntelligence: React.FC = () => {
  const selectedTarget = useProjectStore((s) => s.selectedTarget);
  const selectTarget = useProjectStore((s) => s.selectTarget);
  const viewMode = useProjectStore((s) => s.viewMode);

  const { network, assessment } = useComputedAssessment();
  const [searchQuery, setSearchQuery] = useState('');

  const activeFlows =
    viewMode === 'baseline' ? assessment.baselineFlows : assessment.modifiedFlows;

  const rankedRoads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...network.roads]
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.locality.toLowerCase().includes(q) ||
          r.roadType.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const ca = activeFlows[a.id]?.congestionScore ?? 0;
        const cb = activeFlows[b.id]?.congestionScore ?? 0;
        return cb - ca;
      });
  }, [network.roads, searchQuery, activeFlows]);

  return (
    <div className="p-panel space-y-5">
      <MapLayers />
      <MapLegend />

      <section className="space-y-2.5 pt-2 border-t border-border-subtle">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-text-primary">Corridors by congestion</span>
          <span className="text-text-muted tabular-nums">{rankedRoads.length}</span>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search corridors or localities..."
            className="w-full h-8 pl-8 pr-2.5 bg-bg-main/80 border border-border-subtle rounded-control text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent"
          />
        </div>

        <div className="space-y-1.5">
          {rankedRoads.map((road) => {
            const st = activeFlows[road.id];
            const isSelected =
              selectedTarget?.type === 'road' && selectedTarget.id === road.id;
            const statusColor = st ? getCongestionColor(st.congestionLevel) : undefined;
            return (
              <button
                key={road.id}
                type="button"
                onClick={() => selectTarget({ type: 'road', id: road.id })}
                className={`w-full p-2.5 rounded-control border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-accent/12 border-border-strong'
                    : 'bg-bg-surface/70 border-border-subtle hover:border-border-strong'
                }`}
              >
                <div className="flex items-start justify-between gap-gap">
                  <span className="text-xs font-medium text-text-primary leading-snug">
                    {road.name}
                  </span>
                  {st && (
                    <span
                      className="text-[11px] font-medium shrink-0"
                      style={{ color: statusColor }}
                    >
                      {getCongestionLabel(st.congestionLevel)}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-text-secondary tabular-nums">
                  <span>{road.locality}</span>
                  <span>{formatNumber(st?.pcuPerHour ?? 0)} PCU/h</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
