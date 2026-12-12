import React from 'react';
import {
  Clock,
  Gauge,
  Bus,
  AlertOctagon,
  ShieldCheck,
  Download,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useProjectStore } from '../store/useProjectStore';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import {
  formatInrCrore,
  formatTimeOfDay,
} from '../utils/formatters';
import { MetricCard } from '../components/analytics/MetricCard';
import {
  VolumeTimelineChart,
  SpeedTransitComparisonChart,
  CongestionDistributionChart,
} from '../components/analytics/ComparisonChart';
import { ModalImpactChart } from '../components/analytics/ModalImpactChart';
import { Button } from '../components/common/Button';

export const ImpactAssessment: React.FC = () => {
  const selectTarget = useProjectStore((s) => s.selectTarget);
  const { project, interventions, assessment } = useComputedAssessment();

  const activeScenario = project.scenarios.find(
    (sc) => sc.id === project.activeScenarioId
  );

  const pct = (modVal: number, baseVal: number) =>
    baseVal > 0 ? ((modVal - baseVal) / baseVal) * 100 : 0;

  const handleExportJson = () => {
    const payload = {
      projectCode: project.code,
      projectName: project.name,
      city: project.cityName,
      scenario: activeScenario?.name,
      evaluatedAt: formatTimeOfDay(assessment.evaluatedTimeOfDayMinutes),
      estimatedCapexInrCrore: assessment.estimatedCapexInrCrore,
      baselineMetrics: assessment.baselineMetrics,
      modifiedMetrics: assessment.modifiedMetrics,
      modalImpacts: assessment.modalImpacts,
      roadImpacts: assessment.roadImpacts,
      interventions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gridlock-impact-${project.code.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-panel space-y-4">
      <div className="flex items-center justify-between gap-gap">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-text-primary truncate">
            {activeScenario?.name ?? 'Scenario Impact'}
          </div>
          <div className="text-[11px] text-text-secondary tabular-nums">
            {interventions.filter((i) => i.enabled).length} active ·{' '}
            {formatInrCrore(assessment.estimatedCapexInrCrore)}
          </div>
        </div>
        <Button
          variant="secondary"
          size="xs"
          leftIcon={<Download className="w-3.5 h-3.5" />}
          onClick={handleExportJson}
        >
          Export
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-gap">
        <MetricCard
          label="Travel Time"
          baselineValue={assessment.baselineMetrics.avgTravelTimeMin.toFixed(1)}
          modifiedValue={assessment.modifiedMetrics.avgTravelTimeMin.toFixed(1)}
          unit="min"
          deltaPct={pct(
            assessment.modifiedMetrics.avgTravelTimeMin,
            assessment.baselineMetrics.avgTravelTimeMin
          )}
          lowerIsBetter
          icon={<Clock className="w-3.5 h-3.5" />}
        />
        <MetricCard
          label="Bus Time"
          baselineValue={assessment.baselineMetrics.publicTransportTravelTimeMin.toFixed(1)}
          modifiedValue={assessment.modifiedMetrics.publicTransportTravelTimeMin.toFixed(1)}
          unit="min"
          deltaPct={pct(
            assessment.modifiedMetrics.publicTransportTravelTimeMin,
            assessment.baselineMetrics.publicTransportTravelTimeMin
          )}
          lowerIsBetter
          icon={<Bus className="w-3.5 h-3.5" />}
        />
        <MetricCard
          label="Avg Speed"
          baselineValue={assessment.baselineMetrics.avgVehicleSpeedKmh.toFixed(1)}
          modifiedValue={assessment.modifiedMetrics.avgVehicleSpeedKmh.toFixed(1)}
          unit="km/h"
          deltaPct={pct(
            assessment.modifiedMetrics.avgVehicleSpeedKmh,
            assessment.baselineMetrics.avgVehicleSpeedKmh
          )}
          icon={<Gauge className="w-3.5 h-3.5" />}
        />
        <MetricCard
          label="Congestion"
          baselineValue={String(assessment.baselineMetrics.congestionIndex)}
          modifiedValue={String(assessment.modifiedMetrics.congestionIndex)}
          unit="/100"
          deltaPct={pct(
            assessment.modifiedMetrics.congestionIndex,
            assessment.baselineMetrics.congestionIndex
          )}
          lowerIsBetter
          icon={<AlertOctagon className="w-3.5 h-3.5" />}
        />
      </div>

      <MetricCard
        label="Pedestrian Safety Score"
        baselineValue={String(assessment.baselineMetrics.pedestrianSafetyScore)}
        modifiedValue={String(assessment.modifiedMetrics.pedestrianSafetyScore)}
        unit="/100"
        deltaPct={pct(
          assessment.modifiedMetrics.pedestrianSafetyScore,
          assessment.baselineMetrics.pedestrianSafetyScore
        )}
        icon={<ShieldCheck className="w-3.5 h-3.5" />}
      />

      {/* Key Findings */}
      <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-flow-free">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Measured Gains</span>
        </div>
        <ul className="space-y-1.5 text-[11px] text-text-secondary leading-relaxed">
          {assessment.positiveFindings.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-flow-free mt-1.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {assessment.spilloverRisks.length > 0 && (
        <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-flow-moderate">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Spillover Risks</span>
          </div>
          <ul className="space-y-1.5 text-[11px] text-text-secondary leading-relaxed">
            {assessment.spilloverRisks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-flow-moderate mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ModalImpactChart records={assessment.modalImpacts} />
      <VolumeTimelineChart data={assessment.hourlySeries} />
      <SpeedTransitComparisonChart data={assessment.hourlySeries} />
      <CongestionDistributionChart roadImpacts={assessment.roadImpacts} />

      {/* Corridor Impact List */}
      <section className="space-y-2 pt-2 border-t border-border-subtle">
        <div className="text-xs font-medium text-text-primary">
          Corridor Outcomes
        </div>
        <div className="space-y-1.5">
          {assessment.roadImpacts.map((row) => (
            <button
              key={row.roadId}
              type="button"
              onClick={() => selectTarget({ type: 'road', id: row.roadId })}
              className="w-full p-2.5 rounded-control bg-bg-surface/70 border border-border-subtle hover:border-border-strong text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-gap text-xs">
                <span className="font-medium text-text-primary truncate">{row.roadName}</span>
                <span
                  className={clsx(
                    'tabular-nums text-[11px] font-medium shrink-0',
                    row.modifiedSpeed >= row.baselineSpeed
                      ? 'text-flow-free'
                      : 'text-flow-congested'
                  )}
                >
                  {row.baselineSpeed.toFixed(0)} → {row.modifiedSpeed.toFixed(0)} km/h
                </span>
              </div>
              <div className="mt-1 text-[11px] text-text-secondary truncate">{row.reason}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
