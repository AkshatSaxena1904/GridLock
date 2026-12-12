import React from 'react';
import { Navigation } from 'lucide-react';
import { clsx } from 'clsx';
import type { CityNetwork } from '../../types/simulation';
import type { TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import {
  formatDelta,
  formatNumber,
  formatRoadType,
  getCongestionColor,
  getCongestionLabel,
} from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { VehicleMixBar } from '../network/VehicleMixBar';

interface TargetInspectorProps {
  network: CityNetwork;
  flows: Record<string, TrafficFlow>;
  selectedTarget: SelectedTarget | null;
  isBaselineView: boolean;
}

export const TargetInspector: React.FC<TargetInspectorProps> = ({
  network,
  flows,
  selectedTarget,
  isBaselineView,
}) => {
  const selectedRoad =
    selectedTarget?.type === 'road'
      ? network.roads.find((r) => r.id === selectedTarget.id)
      : undefined;
  const selectedIntersection =
    selectedTarget?.type === 'intersection'
      ? network.intersections.find((i) => i.id === selectedTarget.id)
      : undefined;
  const flow = selectedRoad ? flows[selectedRoad.id] : undefined;

  if (selectedRoad && flow) {
    const congestionColor = getCongestionColor(flow.congestionLevel);
    return (
      <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-3">
        <div>
          <div className="flex items-start justify-between gap-gap">
            <h3 className="text-xs font-semibold text-text-primary leading-snug">
              {selectedRoad.name}
            </h3>
            <Badge
              tone={
                flow.congestionLevel === 'low'
                  ? 'success'
                  : flow.congestionLevel === 'medium'
                    ? 'warning'
                    : flow.congestionLevel === 'closed'
                      ? 'neutral'
                      : 'danger'
              }
              dot
            >
              {flow.isClosed ? 'Restricted' : `LOS ${flow.levelOfService}`}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-text-secondary">
            <span>{selectedRoad.locality}</span>
            <span className="text-text-muted">·</span>
            <span>{formatRoadType(selectedRoad.roadType)}</span>
            <span className="text-text-muted">·</span>
            <span className="tabular-nums">
              {selectedRoad.lanes}L ({selectedRoad.carriagewayWidthM}m)
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-text-secondary">
              Load ({getCongestionLabel(flow.congestionLevel)})
            </span>
            <span className="font-semibold tabular-nums" style={{ color: congestionColor }}>
              {flow.isClosed ? 'Restricted' : `${Math.round(flow.congestionScore * 100)}%`}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-control bg-bg-main overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.round(flow.congestionScore * 100))}%`,
                backgroundColor: congestionColor,
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gap">
          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Traffic Flow</div>
            <div className="mt-0.5 flex items-baseline justify-between gap-1">
              <span className="text-xs font-semibold text-text-primary tabular-nums">
                {formatNumber(flow.pcuPerHour)}
              </span>
              <span className="text-[10px] text-text-muted">PCU/h</span>
            </div>
            {!isBaselineView && flow.volumeDeltaPct !== 0 && (
              <div
                className={clsx(
                  'text-[10px] mt-0.5 tabular-nums',
                  flow.volumeDeltaPct > 0 ? 'text-flow-moderate' : 'text-flow-free'
                )}
              >
                {formatDelta(flow.volumeDeltaPct)} vs base
              </div>
            )}
          </div>

          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Average Speed</div>
            <div className="mt-0.5 flex items-baseline justify-between gap-1">
              <span className="text-xs font-semibold text-text-primary tabular-nums">
                {flow.avgSpeedKmh.toFixed(1)}
              </span>
              <span className="text-[10px] text-text-muted">km/h</span>
            </div>
            {!isBaselineView && flow.speedDeltaPct !== 0 && (
              <div
                className={clsx(
                  'text-[10px] mt-0.5 tabular-nums',
                  flow.speedDeltaPct >= 0 ? 'text-flow-free' : 'text-flow-congested'
                )}
              >
                {formatDelta(flow.speedDeltaPct)} vs base
              </div>
            )}
          </div>

          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Bus Speed</div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-accent tabular-nums">
                {selectedRoad.hasBusRoute ? `${flow.busSpeedKmh.toFixed(1)} km/h` : 'No route'}
              </span>
            </div>
          </div>

          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Footpath / Limit</div>
            <div className="mt-0.5 flex items-baseline justify-between text-xs text-text-primary tabular-nums">
              <span>{selectedRoad.footpathWidthM}m</span>
              <span className="text-text-secondary">{flow.effectiveSpeedLimitKmh} km/h</span>
            </div>
          </div>
        </div>

        <VehicleMixBar composition={flow.composition} compact />
      </div>
    );
  }

  if (selectedIntersection) {
    return (
      <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-3">
        <div>
          <div className="flex items-start justify-between gap-gap">
            <h3 className="text-xs font-semibold text-text-primary">
              {selectedIntersection.name}
            </h3>
            <Badge
              tone={selectedIntersection.signalTiming.transitSignalPriority ? 'accent' : 'success'}
              dot
            >
              {selectedIntersection.signalTiming.transitSignalPriority ? 'Bus Priority' : 'Signalised'}
            </Badge>
          </div>
          <div className="text-[11px] text-text-secondary mt-1">
            {selectedIntersection.locality} · {selectedIntersection.connectedRoadIds.length} approaches
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gap">
          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Signal Cycle</div>
            <div className="text-xs font-semibold text-text-primary tabular-nums mt-0.5">
              {selectedIntersection.signalTiming.cycleLengthSec}s
            </div>
          </div>
          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Avg Delay</div>
            <div className="text-xs font-semibold text-flow-moderate tabular-nums mt-0.5">
              {selectedIntersection.avgDelaySec}s / veh
            </div>
          </div>
          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Peak Queue</div>
            <div className="text-xs font-semibold text-text-primary tabular-nums mt-0.5">
              {selectedIntersection.queueLengthMeters} m
            </div>
          </div>
          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="text-[10px] text-text-muted">Pedestrians</div>
            <div className="text-xs font-semibold text-text-primary tabular-nums mt-0.5">
              {formatNumber(selectedIntersection.pedestrianVolumePph)}/h
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-panel rounded-control bg-bg-surface/60 border border-dashed border-border-subtle text-center">
      <Navigation className="w-4 h-4 text-text-muted mx-auto mb-1.5" />
      <p className="text-xs text-text-secondary">
        Select a road corridor or junction on the map to inspect telemetry.
      </p>
    </div>
  );
};
