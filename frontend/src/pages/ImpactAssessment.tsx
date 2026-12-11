import React from 'react';
import {
  Clock,
  Gauge,
  Bus,
  AlertOctagon,
  ShieldCheck,
  ArrowLeft,
  Download,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../store/useAppStore';
import { useProjectStore } from '../store/useProjectStore';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import {
  formatInrCrore,
  formatNumber,
  formatRoadType,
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
import { Badge } from '../components/common/Badge';

export const ImpactAssessment: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const selectTarget = useProjectStore((s) => s.selectTarget);
  const { project, interventions, assessment } = useComputedAssessment();

  const activeScenario = project.scenarios.find(
    (sc) => sc.id === project.activeScenarioId
  );

  const pct = (modVal: number, baseVal: number) =>
    baseVal > 0 ? ((modVal - baseVal) / baseVal) * 100 : 0;

  const handleExportDprJson = () => {
    const payload = {
      projectCode: project.code,
      projectName: project.name,
      authority: project.authority,
      city: project.cityName,
      locality: project.locality,
      scenario: activeScenario?.name,
      evaluatedAtIst: `${formatTimeOfDay(assessment.evaluatedTimeOfDayMinutes)} IST`,
      estimatedCapexInrCrore: assessment.estimatedCapexInrCrore,
      baselineMetrics: assessment.baselineMetrics,
      modifiedMetrics: assessment.modifiedMetrics,
      modalImpacts: assessment.modalImpacts,
      roadImpacts: assessment.roadImpacts,
      findings: {
        positiveFindings: assessment.positiveFindings,
        spilloverRisks: assessment.spilloverRisks,
        recommendedMitigations: assessment.recommendedMitigations,
      },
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
    <div className="h-full overflow-y-auto bg-[#0B1016]">
      <div className="max-w-[1260px] mx-auto px-6 sm:px-8 py-7 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#253341]/80">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#91A0AF]">
              <span className="font-mono text-[#38BDF8]">{project.code}</span>
              <span className="text-[#253341]">·</span>
              <span>{project.authority}</span>
              <span className="text-[#253341]">·</span>
              <span className="font-mono">
                {formatTimeOfDay(assessment.evaluatedTimeOfDayMinutes)} IST
              </span>
            </div>
            <h1 className="text-[20px] sm:text-[22px] font-semibold text-[#E7EDF4] tracking-[-0.015em]">
              Impact Assessment — {project.name}
            </h1>
            <p className="text-[13px] text-[#91A0AF]">
              Baseline vs.{' '}
              <strong className="text-[#E7EDF4] font-medium">
                {activeScenario?.name ?? 'Proposed Scenario'}
              </strong>{' '}
              · {interventions.filter((i) => i.enabled).length} interventions · Indicative CAPEX{' '}
              <span className="font-mono text-[#E7EDF4]">
                {formatInrCrore(assessment.estimatedCapexInrCrore)}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              onClick={() => setActivePage('interventions')}
            >
              Designer
            </Button>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={handleExportDprJson}
            >
              Export DPR JSON
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
              onClick={() => setActivePage('collaborate')}
            >
              Submit for Review
            </Button>
          </div>
        </div>

        {/* 5 Core KPI Metric Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          <MetricCard
            label="Corridor Travel Time (8 km)"
            baselineValue={assessment.baselineMetrics.avgTravelTimeMin.toFixed(1)}
            modifiedValue={assessment.modifiedMetrics.avgTravelTimeMin.toFixed(1)}
            unit="min"
            deltaPct={pct(
              assessment.modifiedMetrics.avgTravelTimeMin,
              assessment.baselineMetrics.avgTravelTimeMin
            )}
            lowerIsBetter
            icon={<Clock className="w-4 h-4" />}
            accentColor="#38BDF8"
          />
          <MetricCard
            label="Bus Travel Time (8 km)"
            baselineValue={assessment.baselineMetrics.publicTransportTravelTimeMin.toFixed(1)}
            modifiedValue={assessment.modifiedMetrics.publicTransportTravelTimeMin.toFixed(1)}
            unit="min"
            deltaPct={pct(
              assessment.modifiedMetrics.publicTransportTravelTimeMin,
              assessment.baselineMetrics.publicTransportTravelTimeMin
            )}
            lowerIsBetter
            icon={<Bus className="w-4 h-4" />}
            accentColor="#A78BFA"
          />
          <MetricCard
            label="Network Speed"
            baselineValue={assessment.baselineMetrics.avgVehicleSpeedKmh.toFixed(1)}
            modifiedValue={assessment.modifiedMetrics.avgVehicleSpeedKmh.toFixed(1)}
            unit="km/h"
            deltaPct={pct(
              assessment.modifiedMetrics.avgVehicleSpeedKmh,
              assessment.baselineMetrics.avgVehicleSpeedKmh
            )}
            icon={<Gauge className="w-4 h-4" />}
            accentColor="#22C55E"
          />
          <MetricCard
            label="Congestion Index"
            baselineValue={String(assessment.baselineMetrics.congestionIndex)}
            modifiedValue={String(assessment.modifiedMetrics.congestionIndex)}
            unit="/100"
            deltaPct={pct(
              assessment.modifiedMetrics.congestionIndex,
              assessment.baselineMetrics.congestionIndex
            )}
            lowerIsBetter
            icon={<AlertOctagon className="w-4 h-4" />}
            accentColor="#F59E0B"
          />
          <MetricCard
            label="Pedestrian Safety Score"
            baselineValue={String(assessment.baselineMetrics.pedestrianSafetyScore)}
            modifiedValue={String(assessment.modifiedMetrics.pedestrianSafetyScore)}
            unit="/100"
            deltaPct={pct(
              assessment.modifiedMetrics.pedestrianSafetyScore,
              assessment.baselineMetrics.pedestrianSafetyScore
            )}
            icon={<ShieldCheck className="w-4 h-4" />}
            accentColor="#22C55E"
          />
        </section>

        {/* B2G Decision Support Findings: Benefits, Spillover Risks & Mitigations */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
          <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-2.5">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#6EE79E]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Measured Gains</span>
            </div>
            <ul className="space-y-2 text-[12px] text-[#C2CEDB] leading-relaxed">
              {assessment.positiveFindings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-2.5">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#F6C167]">
              <AlertTriangle className="w-4 h-4" />
              <span>Spillover &amp; Trade-Offs</span>
            </div>
            <ul className="space-y-2 text-[12px] text-[#C2CEDB] leading-relaxed">
              {assessment.spilloverRisks.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-2.5">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#38BDF8]">
              <Lightbulb className="w-4 h-4" />
              <span>Enforcement &amp; Mitigation</span>
            </div>
            <ul className="space-y-2 text-[12px] text-[#C2CEDB] leading-relaxed">
              {assessment.recommendedMitigations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Indian Road User Modal Impact Breakdown */}
        <ModalImpactChart records={assessment.modalImpacts} />

        {/* Recharts Comparisons */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <VolumeTimelineChart data={assessment.hourlySeries} />
          <SpeedTransitComparisonChart data={assessment.hourlySeries} />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2">
            <CongestionDistributionChart roadImpacts={assessment.roadImpacts} />
          </div>
          <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] flex flex-col justify-between gap-3">
            <div>
              <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
                Network Externalities &amp; Throughput
              </h3>
              <p className="text-[12px] text-[#91A0AF] mt-0.5">
                Aggregate PCU capacity, junction delay, and emissions
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 flex items-center justify-between">
                <span className="text-[#91A0AF]">PCU Throughput</span>
                <span className="font-mono font-semibold text-[#E7EDF4] tabular-nums">
                  {formatNumber(assessment.modifiedMetrics.totalThroughputPcuHr)} PCU/h
                </span>
              </div>
              <div className="p-3 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 flex items-center justify-between">
                <span className="text-[#91A0AF]">Avg. Junction Delay</span>
                <span className="font-mono font-semibold text-[#E7EDF4] tabular-nums">
                  {assessment.baselineMetrics.avgIntersectionDelaySec}s →{' '}
                  {assessment.modifiedMetrics.avgIntersectionDelaySec}s
                </span>
              </div>
              <div className="p-3 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 flex items-center justify-between">
                <span className="text-[#91A0AF]">Estimated CO₂ Output</span>
                <span className="font-mono font-semibold text-[#E7EDF4] tabular-nums">
                  {formatNumber(assessment.modifiedMetrics.co2EmissionsKgPerHr)} kg/h
                </span>
              </div>
              <div className="p-3 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 flex items-center justify-between">
                <span className="text-[#91A0AF]">Indicative Civil CAPEX</span>
                <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">
                  {formatInrCrore(assessment.estimatedCapexInrCrore)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Corridor-Level Impact Table */}
        <section className="rounded-[6px] bg-[#121B25] border border-[#253341] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#253341] flex items-center justify-between">
            <div>
              <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
                Corridor-Level Impact Analysis
              </h3>
              <p className="text-[12px] text-[#91A0AF]">
                Select any row to inspect the corridor inside the Intervention Designer
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#738496]">
              {assessment.roadImpacts.length} CORRIDORS
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#253341] bg-[#0D141C] text-[11px] text-[#91A0AF]">
                  <th className="py-2.5 px-4 font-medium">Corridor</th>
                  <th className="py-2.5 px-3 text-right font-medium">PCU/h (Base → Mod)</th>
                  <th className="py-2.5 px-3 text-right font-medium">Speed (km/h)</th>
                  <th className="py-2.5 px-3 text-center font-medium">LOS</th>
                  <th className="py-2.5 px-3 font-medium">Outcome</th>
                  <th className="py-2.5 px-4 font-medium">Engineering Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#253341]/60 text-xs">
                {assessment.roadImpacts.map((row) => (
                  <tr
                    key={row.roadId}
                    onClick={() => {
                      selectTarget({ type: 'road', id: row.roadId });
                      setActivePage('interventions');
                    }}
                    className="hover:bg-[#182330]/70 transition-colors cursor-pointer"
                  >
                    <td className="py-2.5 px-4">
                      <div className="font-medium text-[#E7EDF4]">{row.roadName}</div>
                      <div className="text-[11px] text-[#738496]">
                        {row.locality} · {formatRoadType(row.roadType)}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[11px] text-[#91A0AF]">
                      {formatNumber(row.baselinePcu)} →{' '}
                      <span className="text-[#E7EDF4] font-medium">
                        {formatNumber(row.modifiedPcu)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[11px]">
                      <span className="text-[#91A0AF]">{row.baselineSpeed.toFixed(1)} → </span>
                      <span
                        className={clsx(
                          'font-medium',
                          row.modifiedSpeed >= row.baselineSpeed
                            ? 'text-[#6EE79E]'
                            : 'text-[#F87171]'
                        )}
                      >
                        {row.modifiedSpeed.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono text-[11px] text-[#E7EDF4]">
                      {row.levelOfService}
                    </td>
                    <td className="py-2.5 px-3">
                      <Badge
                        tone={
                          row.impactType === 'positive'
                            ? 'success'
                            : row.impactType === 'negative'
                              ? 'danger'
                              : row.impactType === 'mixed'
                                ? 'warning'
                                : 'neutral'
                        }
                      >
                        {row.impactType === 'positive'
                          ? 'Improved'
                          : row.impactType === 'negative'
                            ? 'Spillover'
                            : row.impactType === 'mixed'
                              ? 'Trade-off'
                              : 'Stable'}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-4 text-[11px] text-[#91A0AF] max-w-xs">
                      {row.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
