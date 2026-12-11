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
import { useScenarioStore } from '../../store/useScenarioStore';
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

  const viewMode = useScenarioStore((s) => s.viewMode);
  const setViewMode = useScenarioStore((s) => s.setViewMode);
  const setTimeOfDay = useScenarioStore((s) => s.setTimeOfDay);

  const { runState, startSimulation, pauseSimulation, resetSimulation } =
    useSimulationRunner();

  const isRunning = runState.status === 'running';
  const isCompleted = runState.status === 'completed';

  const speedDiff = metrics.avgVehicleSpeedKmh - baselineMetrics.avgVehicleSpeedKmh;
  const transitDiff =
    metrics.publicTransportTravelTimeMin - baselineMetrics.publicTransportTravelTimeMin;

  return (
    <div className="shrink-0 bg-[#111820] border-t border-[#263342] z-20">
      {/* Compact control bar (always visible) */}
      <div className="px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Playback buttons */}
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

          {/* Before / After scenario toggle */}
          <div className="ml-1 flex items-center bg-[#0B0F14] border border-[#263342] rounded p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('baseline')}
              className={clsx(
                'px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer',
                viewMode === 'baseline'
                  ? 'bg-[#1B2633] text-[#E8EDF3]'
                  : 'text-[#8A9AAA] hover:text-[#E8EDF3]'
              )}
            >
              Before (Baseline)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('modified')}
              className={clsx(
                'px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer',
                viewMode === 'modified'
                  ? 'bg-[#38BDF8]/18 text-[#38BDF8]'
                  : 'text-[#8A9AAA] hover:text-[#E8EDF3]'
              )}
            >
              After (Modified)
            </button>
          </div>
        </div>

        {/* Center: Progress bar & Solver status */}
        <div className="flex-1 min-w-[220px] max-w-xl">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="inline-flex items-center gap-1.5 text-[#8A9AAA] truncate">
              {isCompleted ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
              ) : (
                <Cpu
                  className={clsx(
                    'w-3.5 h-3.5 shrink-0',
                    isRunning ? 'text-[#38BDF8] animate-pulse' : 'text-[#5C6E80]'
                  )}
                />
              )}
              <span className="truncate">{runState.currentPhase}</span>
            </span>
            <span className="font-mono text-[11px] text-[#E8EDF3] tabular-nums ml-2 shrink-0">
              {Math.round(runState.progress)}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-sm bg-[#0B0F14] border border-[#263342]/80 overflow-hidden">
            <div
              className={clsx(
                'h-full transition-all duration-100',
                isCompleted
                  ? 'bg-[#22C55E]'
                  : isRunning
                    ? 'bg-[#38BDF8]'
                    : 'bg-[#334457]'
              )}
              style={{ width: `${runState.progress}%` }}
            />
          </div>
        </div>

        {/* Right: Results CTA & Collapse */}
        <div className="flex items-center gap-2">
          {isCompleted ? (
            <Button
              variant="accent-outline"
              size="sm"
              leftIcon={<BarChart3 className="w-3.5 h-3.5" />}
              onClick={() => setActivePage('analytics')}
            >
              Inspect Results
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="xs"
              leftIcon={<BarChart3 className="w-3.5 h-3.5" />}
              onClick={() => setActivePage('analytics')}
            >
              Analytics
            </Button>
          )}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded text-[#8A9AAA] hover:text-[#E8EDF3] hover:bg-[#151E28] border border-[#263342] transition-colors cursor-pointer"
            title={collapsed ? 'Expand timeline & telemetry' : 'Collapse bottom drawer'}
          >
            {collapsed ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Time-of-Day Scrubber & Live KPI Strip */}
      {!collapsed && (
        <div className="px-4 py-2.5 border-t border-[#263342]/70 bg-[#0E141C] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Time progression scrubber */}
          <div className="flex-1 flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0 bg-[#151E28] border border-[#263342] rounded px-2.5 py-1">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="font-mono text-xs font-semibold text-[#E8EDF3] tabular-nums">
                {formatTimeOfDay(runState.timeOfDayMinutes)}
              </span>
              <span className="text-[10px] font-mono text-[#8A9AAA] uppercase">
                {formatTimePeriodLabel(runState.timeOfDayMinutes)}
              </span>
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <input
                type="range"
                aria-label="Simulation time of day"
                min={360}
                max={1320}
                step={15}
                value={runState.timeOfDayMinutes}
                onChange={(e) => setTimeOfDay(Number(e.target.value))}
                className="w-full gis-slider"
              />
              <div className="flex justify-between text-[9px] font-mono text-[#5C6E80] tabular-nums">
                <span>06:00</span>
                <span className="text-[#F59E0B]">08:30 AM Peak</span>
                <span>12:00</span>
                <span className="text-[#EF4444]">17:30 PM Peak</span>
                <span>22:00</span>
              </div>
            </div>
          </div>

          {/* Live Compact Telemetry Readout */}
          <div className="flex items-center gap-4 shrink-0 border-t lg:border-t-0 lg:border-l border-[#263342] pt-2 lg:pt-0 lg:pl-4 text-xs">
            <div>
              <div className="text-[10px] text-[#6B7E91]">Network Speed</div>
              <div className="font-mono font-semibold text-[#E8EDF3] tabular-nums">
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
              <div className="text-[10px] text-[#6B7E91]">Congestion Idx</div>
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
                {metrics.congestionIndex} / 100
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#6B7E91]">Bus Trip (7.2km)</div>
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
