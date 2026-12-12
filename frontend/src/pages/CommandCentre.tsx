import React from 'react';
import { Clock, Gauge, Bus, AlertOctagon, ShieldCheck, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { AVAILABLE_CITIES } from '../data/cities';
import { useProjectStore } from '../store/useProjectStore';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import { formatNumber } from '../utils/formatters';
import { SimulationControls } from '../components/interventions/SimulationControls';
import { TargetInspector } from '../components/interventions/TargetInspector';

export const CommandCentre: React.FC = () => {
  const projects = useProjectStore((s) => s.projects);
  const selectProject = useProjectStore((s) => s.selectProject);
  const createProject = useProjectStore((s) => s.createProject);
  const selectedTarget = useProjectStore((s) => s.selectedTarget);
  const viewMode = useProjectStore((s) => s.viewMode);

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
