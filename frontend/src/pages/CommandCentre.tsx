import React from 'react';
import { Clock, Gauge, Bus, AlertOctagon, ShieldCheck, Activity, Car, Flame, Zap, RotateCcw } from 'lucide-react';
import { clsx } from 'clsx';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { AVAILABLE_CITIES } from '../data/cities';
import { useProjectStore } from '../store/useProjectStore';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import { formatNumber, formatTimeOfDay, formatTimePeriodLabel } from '../utils/formatters';
import { SimulationControls } from '../components/interventions/SimulationControls';
import { TargetInspector } from '../components/interventions/TargetInspector';

export const CommandCentre: React.FC = () => {
  const projects = useProjectStore((s) => s.projects);
  const selectProject = useProjectStore((s) => s.selectProject);
  const createProject = useProjectStore((s) => s.createProject);
  const selectedTarget = useProjectStore((s) => s.selectedTarget);
  const viewMode = useProjectStore((s) => s.viewMode);
  const liveTelemetry = useProjectStore((s) => s.liveTelemetry);
  const heatmapVisible = useProjectStore((s) => s.heatmapVisible);
  const toggleHeatmap = useProjectStore((s) => s.toggleHeatmap);
  const timeOfDayMinutes = useProjectStore((s) => s.runState.timeOfDayMinutes);
  const setTimeOfDay = useProjectStore((s) => s.setTimeOfDay);
  const closedRoadIds = useProjectStore((s) => s.closedRoadIds);
  const triggerChaosClosure = useProjectStore((s) => s.triggerChaosClosure);
  const clearChaosClosures = useProjectStore((s) => s.clearChaosClosures);

  const { project, network, assessment } = useComputedAssessment();

  const activeFlows =
    viewMode === 'baseline' ? assessment.baselineFlows : assessment.modifiedFlows;
  const activeMetrics =
    viewMode === 'baseline' ? assessment.baselineMetrics : assessment.modifiedMetrics;
  const base = assessment.baselineMetrics;

  const congestionTone =
    activeMetrics.congestionIndex >= 72
      ? 'text-flow-congested'
      : activeMetrics.congestionIndex >= 45
        ? 'text-flow-moderate'
        : 'text-flow-free';

  const handleSwitchCity = (cityId: string, cityName: string) => {
    const existing = projects.find((p) => p.cityId === cityId);
    if (existing) {
      selectProject(existing.id);
    } else {
      createProject({
        name: `${cityName} Study`,
        cityId,
        description: `Corridor study for ${cityName}.`,
        scenarioName: 'Scenario A',
        tags: ['Bus Priority', cityName],
      });
    }
  };

  const kpis = [
    {
      label: 'Avg Speed',
      value: `${activeMetrics.avgVehicleSpeedKmh.toFixed(1)} km/h`,
      delta: activeMetrics.avgVehicleSpeedKmh - base.avgVehicleSpeedKmh,
      lowerIsBetter: false,
      icon: Gauge,
      valueClass: 'text-text-primary',
    },
    {
      label: 'Congestion',
      value: `${activeMetrics.congestionIndex}/100`,
      delta: activeMetrics.congestionIndex - base.congestionIndex,
      lowerIsBetter: true,
      icon: AlertOctagon,
      valueClass: congestionTone,
    },
    {
      label: 'Corridor Time',
      value: `${activeMetrics.avgTravelTimeMin.toFixed(1)} min`,
      delta: activeMetrics.avgTravelTimeMin - base.avgTravelTimeMin,
      lowerIsBetter: true,
      icon: Clock,
      valueClass: 'text-text-primary',
    },
    {
      label: 'Bus Time',
      value: `${activeMetrics.publicTransportTravelTimeMin.toFixed(1)} min`,
      delta: activeMetrics.publicTransportTravelTimeMin - base.publicTransportTravelTimeMin,
      lowerIsBetter: true,
      icon: Bus,
      valueClass: 'text-accent',
    },
    {
      label: 'Safety Score',
      value: `${activeMetrics.pedestrianSafetyScore}/100`,
      delta: activeMetrics.pedestrianSafetyScore - base.pedestrianSafetyScore,
      lowerIsBetter: false,
      icon: ShieldCheck,
      valueClass: 'text-flow-free',
    },
    {
      label: 'Throughput',
      value: `${formatNumber(activeMetrics.totalThroughputPcuHr)}`,
      delta: 0,
      lowerIsBetter: false,
      icon: Activity,
      valueClass: 'text-text-primary',
    },
  ];

  return (
    <div className="p-panel space-y-4">
      {/* Live A* Car Traffic Telemetry + Congestion Heatmap Toggle + Recharts Live Chart */}
      <section className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-3">
        <div className="flex items-center justify-between gap-gap">
          <span className="text-xs font-medium text-text-primary">Live Traffic</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => triggerChaosClosure(network.roads.map((r) => r.id))}
              title="Close a random road"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-control text-[11px] font-medium border bg-flow-congested/12 border-flow-congested/35 text-flow-congested hover:bg-flow-congested/20 transition-colors cursor-pointer"
            >
              <Zap className="w-3 h-3" />
              Chaos{closedRoadIds.length > 0 ? ` (${closedRoadIds.length})` : ''}
            </button>
            {closedRoadIds.length > 0 && (
              <button
                type="button"
                onClick={clearChaosClosures}
                title="Reopen closed roads"
                className="p-1 rounded-control border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleHeatmap}
              className={clsx(
                'inline-flex items-center gap-1 px-2 py-1 rounded-control text-[11px] font-medium border transition-colors cursor-pointer',
                heatmapVisible
                  ? 'bg-accent/15 border-border-strong text-accent'
                  : 'bg-bg-main/70 border-border-subtle text-text-secondary hover:text-text-primary'
              )}
            >
              <Flame className="w-3 h-3" />
              Heatmap
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-text-primary font-medium tabular-nums">
              {formatTimeOfDay(timeOfDayMinutes)} · {formatTimePeriodLabel(timeOfDayMinutes)}
            </span>
            <span className="text-text-secondary tabular-nums">
              {liveTelemetry.carsOnRoad} cars
            </span>
          </div>
          <input
            type="range"
            aria-label="Rush hour timeline"
            min={360}
            max={1320}
            step={15}
            value={timeOfDayMinutes}
            onChange={(e) => setTimeOfDay(Number(e.target.value))}
            className="w-full gis-slider"
          />
        </div>

        <div className="grid grid-cols-2 gap-gap">
          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="flex items-center justify-between text-[11px] text-text-secondary">
              <span>Avg Trip Time</span>
              <Clock className="w-3 h-3 text-accent" />
            </div>
            <div className="text-sm font-semibold text-text-primary tabular-nums mt-0.5">
              {liveTelemetry.avgTripTimeSec > 0
                ? `${(liveTelemetry.avgTripTimeSec / 60).toFixed(1)} min`
                : '—'}
            </div>
          </div>

          <div className="p-2 rounded-control bg-bg-main/70 border border-border-subtle">
            <div className="flex items-center justify-between text-[11px] text-text-secondary">
              <span>Cars on Road</span>
              <Car className="w-3 h-3 text-accent" />
            </div>
            <div className="text-sm font-semibold text-text-primary tabular-nums mt-0.5">
              {liveTelemetry.carsOnRoad}
            </div>
          </div>
        </div>

        <div className="h-[110px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={liveTelemetry.history}
              margin={{ top: 4, right: 4, left: -24, bottom: 0 }}
            >
              <defs>
                <linearGradient id="liveCongGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="timeLabel"
                stroke="var(--color-text-muted)"
                tick={{ fontSize: 9, fill: 'var(--color-text-muted)' }}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                stroke="var(--color-text-muted)"
                tick={{ fontSize: 9, fill: 'var(--color-text-muted)' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-bg-glass-strong)',
                  borderColor: 'var(--color-border-subtle)',
                  borderRadius: 'var(--radius-control)',
                  fontSize: 11,
                  color: 'var(--color-text-primary)',
                }}
              />
              <Area
                type="monotone"
                dataKey="avgTripTimeSec"
                name="Avg Trip (s)"
                stroke="var(--color-accent)"
                strokeWidth={2}
                fill="url(#liveCongGrad)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <SimulationControls metrics={activeMetrics} baselineMetrics={base} />

      {/* Core Live Metrics */}
      <section className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-text-primary">Network Telemetry</span>
          <span className="text-text-secondary">{network.cityName}</span>
        </div>

        <div className="grid grid-cols-2 gap-gap">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            const showDelta = viewMode === 'modified' && Math.abs(kpi.delta) >= 0.1;
            const improved = kpi.lowerIsBetter ? kpi.delta < 0 : kpi.delta > 0;
            return (
              <div
                key={kpi.label}
                className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] text-text-secondary">
                  <span>{kpi.label}</span>
                  <Icon className="w-3.5 h-3.5 text-accent" />
                </div>
                <div className="flex items-baseline justify-between gap-1">
                  <span className={clsx('text-sm font-semibold tabular-nums', kpi.valueClass)}>
                    {kpi.value}
                  </span>
                  {showDelta && (
                    <span
                      className={clsx(
                        'text-[10px] font-medium tabular-nums',
                        improved ? 'text-flow-free' : 'text-flow-congested'
                      )}
                    >
                      {kpi.delta > 0 ? '+' : ''}
                      {kpi.delta.toFixed(1)}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected Target Telemetry */}
      <section className="space-y-2">
        <div className="text-xs font-medium text-text-primary">Selected Element</div>
        <TargetInspector
          network={network}
          flows={activeFlows}
          selectedTarget={selectedTarget}
          isBaselineView={viewMode === 'baseline'}
        />
      </section>

      {/* City Network Switcher */}
      <section className="space-y-2 pt-2 border-t border-border-subtle">
        <div className="text-xs font-medium text-text-primary">City Networks</div>
        <div className="grid grid-cols-2 gap-gap">
          {AVAILABLE_CITIES.map((city) => {
            const active = project.cityId === city.cityId;
            return (
              <button
                key={city.cityId}
                type="button"
                onClick={() => handleSwitchCity(city.cityId, city.cityName)}
                className={clsx(
                  'px-2.5 py-2 rounded-control border text-left transition-colors cursor-pointer',
                  active
                    ? 'bg-accent/12 border-border-strong text-text-primary'
                    : 'bg-bg-surface/60 border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong'
                )}
              >
                <div className="text-xs font-medium truncate">{city.cityName}</div>
                <div className="text-[11px] text-text-muted truncate">{city.state}</div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
