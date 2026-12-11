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
    return (
      <div className="p-3 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[13px] font-semibold text-[#E7EDF4] leading-snug">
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
          <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-[#91A0AF]">
            <span>{selectedRoad.locality}</span>
            <span className="text-[#253341]">·</span>
            <span>{formatRoadType(selectedRoad.roadType)}</span>
            <span className="text-[#253341]">·</span>
            <span className="font-mono">{selectedRoad.lanes}L ({selectedRoad.carriagewayWidthM}m)</span>
          </div>
        </div>

        {/* V/C bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#91A0AF]">
              PCU Load ({getCongestionLabel(flow.congestionLevel)})
            </span>
            <span
              className="font-mono font-semibold tabular-nums"
              style={{ color: getCongestionColor(flow.congestionLevel) }}
            >
              {flow.isClosed ? 'RESTRICTED' : `${Math.round(flow.congestionScore * 100)}%`}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-sm bg-[#0B1016] overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.round(flow.congestionScore * 100))}%`,
                backgroundColor: getCongestionColor(flow.congestionLevel),
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Traffic Flow</div>
            <div className="mt-0.5 flex items-baseline justify-between gap-1">
              <span className="text-[13px] font-semibold font-mono text-[#E7EDF4] tabular-nums">
                {formatNumber(flow.pcuPerHour)}
              </span>
              <span className="text-[10px] text-[#738496]">PCU/h</span>
            </div>
            {!isBaselineView && flow.volumeDeltaPct !== 0 && (
              <div
                className={clsx(
                  'text-[10px] font-mono mt-0.5 tabular-nums',
                  flow.volumeDeltaPct > 0 ? 'text-[#F59E0B]' : 'text-[#22C55E]'
                )}
              >
                {formatDelta(flow.volumeDeltaPct)} vs base
              </div>
            )}
          </div>

          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Average Speed</div>
            <div className="mt-0.5 flex items-baseline justify-between gap-1">
              <span className="text-[13px] font-semibold font-mono text-[#E7EDF4] tabular-nums">
                {flow.avgSpeedKmh.toFixed(1)}
              </span>
              <span className="text-[10px] text-[#738496]">km/h</span>
            </div>
            {!isBaselineView && flow.speedDeltaPct !== 0 && (
              <div
                className={clsx(
                  'text-[10px] font-mono mt-0.5 tabular-nums',
                  flow.speedDeltaPct >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'
                )}
              >
                {formatDelta(flow.speedDeltaPct)} vs base
              </div>
            )}
          </div>

          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">City Bus Speed</div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <span className="text-xs font-semibold font-mono text-[#A78BFA] tabular-nums">
                {selectedRoad.hasBusRoute ? `${flow.busSpeedKmh.toFixed(1)} km/h` : 'No route'}
              </span>
              {flow.hasDedicatedBusLane && (
                <span className="text-[9px] font-mono text-[#A78BFA] bg-[#A78BFA]/15 px-1 rounded">
                  LANE
                </span>
              )}
            </div>
          </div>

          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Footpath / Limit</div>
            <div className="mt-0.5 flex items-baseline justify-between text-xs font-mono text-[#E7EDF4] tabular-nums">
              <span>{selectedRoad.footpathWidthM}m</span>
              <span className="text-[#91A0AF]">{flow.effectiveSpeedLimitKmh} km/h</span>
            </div>
          </div>
        </div>

        <VehicleMixBar composition={flow.composition} compact />
      </div>
    );
  }

  if (selectedIntersection) {
    return (
      <div className="p-3 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
              {selectedIntersection.name}
            </h3>
            <Badge
              tone={selectedIntersection.signalTiming.transitSignalPriority ? 'bus' : 'success'}
              dot
            >
              {selectedIntersection.signalTiming.transitSignalPriority ? 'Bus Priority' : 'Signalised'}
            </Badge>
          </div>
          <div className="text-[11px] text-[#91A0AF] mt-1">
            {selectedIntersection.locality} · {selectedIntersection.connectedRoadIds.length} approaches
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Signal Cycle</div>
            <div className="text-[13px] font-semibold font-mono text-[#E7EDF4] tabular-nums mt-0.5">
              {selectedIntersection.signalTiming.cycleLengthSec}s
            </div>
          </div>
          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Avg Delay</div>
            <div className="text-[13px] font-semibold font-mono text-[#F59E0B] tabular-nums mt-0.5">
              {selectedIntersection.avgDelaySec}s / veh
            </div>
          </div>
          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Peak Queue</div>
            <div className="text-[13px] font-semibold font-mono text-[#E7EDF4] tabular-nums mt-0.5">
              {selectedIntersection.queueLengthMeters} m
            </div>
          </div>
          <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
            <div className="text-[10px] text-[#738496]">Pedestrians</div>
            <div className="text-[13px] font-semibold font-mono text-[#E7EDF4] tabular-nums mt-0.5">
              {formatNumber(selectedIntersection.pedestrianVolumePph)}/h
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-[6px] bg-[#0B1016] border border-dashed border-[#253341] text-center">
      <Navigation className="w-4 h-4 text-[#5F7184] mx-auto mb-1.5" />
      <p className="text-xs text-[#91A0AF]">
        Select any road corridor or junction on the map to inspect Indian traffic telemetry.
      </p>
    </div>
  );
};
