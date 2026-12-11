import React from 'react';
import { CheckCircle2, AlertTriangle, Scale } from 'lucide-react';
import type { ScenarioModification } from '../../types/simulation';
import type { RoadImpactRecord, TrafficMetrics } from '../../types/traffic';

interface ImpactSummaryProps {
  baselineMetrics: TrafficMetrics;
  modifiedMetrics: TrafficMetrics;
  roadImpacts: RoadImpactRecord[];
  modifications: ScenarioModification[];
}

export const ImpactSummary: React.FC<ImpactSummaryProps> = ({
  baselineMetrics,
  modifiedMetrics,
  roadImpacts,
  modifications,
}) => {
  const activeMods = modifications.filter((m) => m.enabled);
  const transitDeltaPct =
    ((modifiedMetrics.publicTransportTravelTimeMin -
      baselineMetrics.publicTransportTravelTimeMin) /
      Math.max(1, baselineMetrics.publicTransportTravelTimeMin)) *
    100;
  const carTravelDeltaPct =
    ((modifiedMetrics.avgTravelTimeMin - baselineMetrics.avgTravelTimeMin) /
      Math.max(1, baselineMetrics.avgTravelTimeMin)) *
    100;
  const co2DeltaPct =
    ((modifiedMetrics.co2EmissionsKgPerHr - baselineMetrics.co2EmissionsKgPerHr) /
      Math.max(1, baselineMetrics.co2EmissionsKgPerHr)) *
    100;

  const worsenedRoads = roadImpacts.filter((r) => r.impactType === 'negative').slice(0, 3);
  const improvedRoads = roadImpacts
    .filter((r) => r.impactType === 'positive' || r.impactType === 'mixed')
    .slice(0, 3);

  const positives: string[] = [];
  const negatives: string[] = [];

  if (transitDeltaPct < -1) {
    positives.push(
      `Public transit corridor travel time improves by ${Math.abs(transitDeltaPct).toFixed(1)}% (${baselineMetrics.publicTransportTravelTimeMin}m → ${modifiedMetrics.publicTransportTravelTimeMin}m), boosting schedule reliability for high-ridership bus lines.`
    );
  }
  if (co2DeltaPct < -1) {
    positives.push(
      `Estimated peak corridor CO₂ output drops by ${Math.abs(co2DeltaPct).toFixed(1)}% due to mode shift and calmer stop-start cycles.`
    );
  }
  if (activeMods.some((m) => m.type === 'road_closure')) {
    positives.push(
      'Pedestrianized / restricted segments eliminate private-vehicle conflicts along key civic retail frontages.'
    );
  }
  if (improvedRoads.length > 0 && positives.length < 3) {
    positives.push(
      `Signal optimization & corridor interventions show measurable flow gains on ${improvedRoads[0].roadName}.`
    );
  }
  if (positives.length === 0) {
    positives.push(
      'Baseline network remains stable; add bus lanes, signal timing adjustments, or closures in the Workspace to test policy trade-offs.'
    );
  }

  if (worsenedRoads.length > 0) {
    negatives.push(
      `Spillover congestion increases on ${worsenedRoads
        .map((r) => `${r.roadName} (+${Math.max(1, r.modifiedCongestion - r.baselineCongestion)} pts V/C)`)
        .join(', ')} as diverted private vehicles seek parallel routes.`
    );
  }
  if (carTravelDeltaPct > 0.8) {
    negatives.push(
      `Private vehicle corridor travel time worsens by +${carTravelDeltaPct.toFixed(1)}% (${baselineMetrics.avgTravelTimeMin}m → ${modifiedMetrics.avgTravelTimeMin}m) during peak periods due to reallocated general-purpose lane capacity.`
    );
  }
  if (modifiedMetrics.totalThroughputVph < baselineMetrics.totalThroughputVph * 0.98) {
    const drop = Math.round(
      ((baselineMetrics.totalThroughputVph - modifiedMetrics.totalThroughputVph) /
        baselineMetrics.totalThroughputVph) *
        100
    );
    negatives.push(
      `Peak private-vehicle throughput contracts by ${drop}%, requiring transit frequency increases or staggered freight deliveries to avoid peripheral queuing.`
    );
  }
  if (negatives.length === 0) {
    negatives.push(
      'No severe spillover bottlenecks detected in the current configuration; consider stress-testing PM Peak (17:30) demand.'
    );
  }

  return (
    <div className="p-4 rounded bg-[#151E28] border border-[#263342] space-y-3.5">
      <div className="flex items-center justify-between border-b border-[#263342] pb-2.5">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-[#38BDF8]" />
          <div>
            <h3 className="text-xs font-semibold text-[#E8EDF3]">
              Policy Trade-Off & Impact Assessment
            </h3>
            <p className="text-[11px] text-[#8A9AAA]">
              Balanced evaluation of {activeMods.length} active scenario modification
              {activeMods.length === 1 ? '' : 's'}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-[#6B7E91] uppercase">
          SYNTHESIS REPORT
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Positive Outcomes */}
        <div className="p-3 rounded bg-[#0E141C] border border-[#22C55E]/25 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Measured Gains & Benefits</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#C5D1DD] leading-relaxed">
            {positives.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Negative Trade-offs */}
        <div className="p-3 rounded bg-[#0E141C] border border-[#F59E0B]/30 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FBBF24]">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Spillover Risks & Negative Trade-Offs</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#C5D1DD] leading-relaxed">
            {negatives.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
