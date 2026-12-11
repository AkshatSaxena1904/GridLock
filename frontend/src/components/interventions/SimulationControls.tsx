import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  BarChart3,
  Clock,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../../store/useAppStore';
import { useProjectStore } from '../../store/useProjectStore';
import { useSimulationRunner } from '../../hooks/useSimulationRunner';
import type { TrafficMetrics } from '../../types/traffic';
import { Button } from '../common/Button';
import { formatTimeOfDay, formatTimePeriodLabel } from '../../utils/formatters';

interface SimulationControlsProps {
  metrics: TrafficMetrics;
  baselineMetrics: TrafficMetrics;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  metrics,
  baselineMetrics,
}) => {
  const collapsed = useAppStore((s) => s.bottomPanelCollapsed);
  const setCollapsed = useAppStore((s) => s.setBottomPanelCollapsed);
  const setActivePage = useAppStore((s) => s.setActivePage);

  const viewMode = useProjectStore((s) => s.viewMode);
  const setViewMode = useProjectStore((s) => s.setViewMode);
  const setTimeOfDay = useProjectStore((s) => s.setTimeOfDay);

  const { runState, startSimulation, pauseSimulation, resetSimulation } =
    useSimulationRunner();

  const isRunning = runState.status === 'running';
  const isCompleted = runState.status === 'completed';

  const speedDiff = metrics.avgVehicleSpeedKmh - baselineMetrics.avgVehicleSpeedKmh;
  const transitDiff =
    metrics.publicTransportTravelTimeMin - baselineMetrics.publicTransportTravelTimeMin;

  return (
    <div className="shrink-0 bg-[#0D141C] border-t border-[#253341] z-20">
      <div className="px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {isRunning ? (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Pause className="w-3.5 h-3.5 text-[#F59E0B]" />}
              onClick={pauseSimulation}
            >
              Pause
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
              onClick={startSimulation}
            >
              {runState.status === 'paused' ? 'Resume' : 'Run Simulation'}
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={resetSimulation}
            title="Reset simulation progress"
          >
            Reset
          </Button>

          <div className="ml-1 flex items-center bg-[#0B1016] border border-[#253341] rounded-[5px] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('baseline')}
              className={clsx(
                'px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer',
                viewMode === 'baseline'
                  ? 'bg-[#182330] text-[#E7EDF4]'
                  : 'text-[#91A0AF] hover:text-[#E7EDF4]'
              )}
            >
              Baseline
            </button>
            <button
              type="button"
              onClick={() => setViewMode('modified')}
              className={clsx(
                'px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer',
                viewMode === 'modified'
                  ? 'bg-[#38BDF8]/16 text-[#38BDF8]'
                  : 'text-[#91A0AF] hover:text-[#E7EDF4]'
              )}
            >
              Proposed
            </button>
          </div>
        </div>

        {/* Solver status & progress */}
        <div className="flex-1 min-w-[220px] max-w-xl">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="inline-flex items-center gap-1.5 text-[#91A0AF] truncate">
              {isCompleted ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
              ) : (
                <Cpu
                  className={clsx(
                    'w-3.5 h-3.5 shrink-0',
                    isRunning ? 'text-[#38BDF8] animate-pulse' : 'text-[#5F7184]'
                  )}
                />
              )}
              <span className="truncate">{runState.currentPhase}</span>
            </span>
            <span className="font-mono text-[11px] text-[#E7EDF4] tabular-nums ml-2 shrink-0">
              {Math.round(runState.progress)}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-sm bg-[#0B1016] border border-[#253341]/80 overflow-hidden">
            <div
              className={clsx(
                'h-full transition-all duration-100',
                isCompleted ? 'bg-[#22C55E]' : isRunning ? 'bg-[#38BDF8]' : 'bg-[#334457]'
              )}
              style={{ width: `${runState.progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={isCompleted ? 'accent-outline' : 'ghost'}
            size="sm"
            leftIcon={<BarChart3 className="w-3.5 h-3.5" />}
            onClick={() => setActivePage('impact')}
          >
            Impact Assessment
          </Button>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-[5px] text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#121B25] border border-[#253341] transition-colors cursor-pointer"
            title={collapsed ? 'Expand timeline' : 'Collapse timeline'}
          >
            {collapsed ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="px-4 py-2.5 border-t border-[#253341]/70 bg-[#0B1016] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1 flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0 bg-[#121B25] border border-[#253341] rounded-[5px] px-2.5 py-1">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="font-mono text-xs font-semibold text-[#E7EDF4] tabular-nums">
                {formatTimeOfDay(runState.timeOfDayMinutes)}
              </span>
              <span className="text-[10px] font-mono text-[#91A0AF]">
                {formatTimePeriodLabel(runState.timeOfDayMinutes)}
              </span>
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <input
                type="range"
                aria-label="Simulation time of day IST"
                min={360}
                max={1320}
                step={15}
                value={runState.timeOfDayMinutes}
                onChange={(e) => setTimeOfDay(Number(e.target.value))}
                className="w-full gis-slider"
              />
              <div className="flex justify-between text-[9px] font-mono text-[#5F7184] tabular-nums">
                <span>06:00</span>
                <span className="text-[#F59E0B]">09:30 AM Peak</span>
                <span>13:00</span>
                <span className="text-[#EF4444]">18:30 PM Peak</span>
                <span>22:00 IST</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0 border-t lg:border-t-0 lg:border-l border-[#253341] pt-2 lg:pt-0 lg:pl-4 text-xs">
            <div>
              <div className="text-[10px] text-[#738496]">Network speed</div>
              <div className="font-mono font-semibold text-[#E7EDF4] tabular-nums">
                {metrics.avgVehicleSpeedKmh} km/h
                {viewMode === 'modified' && Math.abs(speedDiff) >= 0.1 && (
                  <span
                    className={clsx(
                      'ml-1.5 text-[10px]',
                      speedDiff >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'
                    )}
                  >
                    ({speedDiff > 0 ? '+' : ''}
                    {speedDiff.toFixed(1)})
                  </span>
                )}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#738496]">Congestion</div>
              <div
                className={clsx(
                  'font-mono font-semibold tabular-nums',
                  metrics.congestionIndex >= 65
                    ? 'text-[#EF4444]'
                    : metrics.congestionIndex >= 45
                      ? 'text-[#F59E0B]'
                      : 'text-[#22C55E]'
                )}
              >
                {metrics.congestionIndex}/100
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#738496]">Bus trip (8 km)</div>
              <div className="font-mono font-semibold text-[#A78BFA] tabular-nums">
                {metrics.publicTransportTravelTimeMin} min
                {viewMode === 'modified' && Math.abs(transitDiff) >= 0.1 && (
                  <span
                    className={clsx(
                      'ml-1.5 text-[10px]',
                      transitDiff <= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'
                    )}
                  >
                    ({transitDiff > 0 ? '+' : ''}
                    {transitDiff.toFixed(1)}m)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
