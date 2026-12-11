import React, { useMemo } from 'react';
import {
  Clock,
  Gauge,
  Car,
  AlertOctagon,
  Bus,
  ArrowLeft,
  Download,
  SlidersHorizontal,
} from 'lucide-react';
import { clsx } from 'clsx';
import { CITY_NETWORKS } from '../data/mockTrafficData';
import { useAppStore } from '../store/useAppStore';
import {
  getActiveModifications,
  getActiveSimulation,
  useScenarioStore,
} from '../store/useScenarioStore';
import { computeNetworkState } from '../utils/trafficModel';
import { formatNumber, formatRoadType, formatTimeOfDay } from '../utils/formatters';
import { MetricCard } from '../components/analytics/MetricCard';
import {
  VolumeTimelineChart,
  SpeedTransitComparisonChart,
  CongestionDistributionChart,
} from '../components/analytics/ComparisonChart';
import { ImpactSummary } from '../components/analytics/ImpactSummary';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const Analytics: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const activeSim = useScenarioStore(getActiveSimulation);
  const runState = useScenarioStore((s) => s.runState);
  const selectTarget = useScenarioStore((s) => s.selectTarget);

  const network = CITY_NETWORKS[activeSim.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
  const modifications = getActiveModifications(activeSim);
  const activeScenario = activeSim.scenarios.find(
    (sc) => sc.id === activeSim.activeScenarioId
  );

  const baseline = useMemo(
    () => computeNetworkState(network, modifications, runState.timeOfDayMinutes, false),
    [network, modifications, runState.timeOfDayMinutes]
  );

  const modified = useMemo(
    () => computeNetworkState(network, modifications, runState.timeOfDayMinutes, true),
    [network, modifications, runState.timeOfDayMinutes]
  );

  const pct = (modVal: number, baseVal: number) =>
    baseVal > 0 ? ((modVal - baseVal) / baseVal) * 100 : 0;

  const handleExportReport = () => {
    const payload = {
      simulation: activeSim.name,
      city: activeSim.cityName,
      scenario: activeScenario?.name,
      evaluatedTime: formatTimeOfDay(runState.timeOfDayMinutes),
      baselineMetrics: baseline.metrics,
      modifiedMetrics: modified.metrics,
      modifications,
      roadImpacts: modified.roadImpacts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gridlock-report-${activeSim.cityId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0B0F14]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-7 py-6 space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#263342]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#38BDF8]">
              <span>BASELINE VS. MODIFIED COMPARISON</span>
              <span className="text-[#263342]">•</span>
              <span className="text-[#8A9AAA]">
                EVALUATED AT {formatTimeOfDay(runState.timeOfDayMinutes)}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-[#E8EDF3] mt-0.5">
              {activeSim.name}
            </h1>
            <p className="text-xs text-[#8A9AAA] mt-0.5">
              Comparing Observed Baseline against{' '}
              <strong className="text-[#E8EDF3]">
                {activeScenario?.name ?? 'Modified Scenario'}
              </strong>{' '}
              ({modifications.filter((m) => m.enabled).length} active modifications)
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              onClick={() => setActivePage('simulations')}
            >
              Back to Workspace
            </Button>
            <Button
              variant="accent-outline"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={handleExportReport}
            >
              Export JSON
            </Button>
          </div>
        </div>

        {/* 5 Core Metric Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          <MetricCard
            label="Avg. Travel Time (7.2 km)"
            baselineValue={baseline.metrics.avgTravelTimeMin.toFixed(1)}
            modifiedValue={modified.metrics.avgTravelTimeMin.toFixed(1)}
            unit="min"
            deltaPct={pct(
              modified.metrics.avgTravelTimeMin,
              baseline.metrics.avgTravelTimeMin
            )}
            lowerIsBetter
            icon={<Clock className="w-4 h-4" />}
            accentColor="#38BDF8"
          />
          <MetricCard
            label="Avg. Vehicle Speed"
            baselineValue={baseline.metrics.avgVehicleSpeedKmh.toFixed(1)}
            modifiedValue={modified.metrics.avgVehicleSpeedKmh.toFixed(1)}
            unit="km/h"
            deltaPct={pct(
              modified.metrics.avgVehicleSpeedKmh,
              baseline.metrics.avgVehicleSpeedKmh
            )}
            lowerIsBetter={false}
            icon={<Gauge className="w-4 h-4" />}
            accentColor="#22C55E"
          />
          <MetricCard
            label="Total Vehicle Throughput"
            baselineValue={formatNumber(baseline.metrics.totalThroughputVph)}
            modifiedValue={formatNumber(modified.metrics.totalThroughputVph)}
            unit="veh/h"
            deltaPct={pct(
              modified.metrics.totalThroughputVph,
              baseline.metrics.totalThroughputVph
            )}
            lowerIsBetter={false}
            icon={<Car className="w-4 h-4" />}
            accentColor="#38BDF8"
          />
          <MetricCard
            label="Congestion Index"
            baselineValue={String(baseline.metrics.congestionIndex)}
            modifiedValue={String(modified.metrics.congestionIndex)}
            unit="/100"
            deltaPct={pct(
              modified.metrics.congestionIndex,
              baseline.metrics.congestionIndex
            )}
            lowerIsBetter
            icon={<AlertOctagon className="w-4 h-4" />}
            accentColor="#F59E0B"
          />
          <MetricCard
            label="Public Transit Travel Time"
            baselineValue={baseline.metrics.publicTransportTravelTimeMin.toFixed(1)}
            modifiedValue={modified.metrics.publicTransportTravelTimeMin.toFixed(1)}
            unit="min"
            deltaPct={pct(
              modified.metrics.publicTransportTravelTimeMin,
              baseline.metrics.publicTransportTravelTimeMin
            )}
            lowerIsBetter
            icon={<Bus className="w-4 h-4" />}
            accentColor="#A78BFA"
          />
        </section>

        {/* Balanced Impact Summary (Positive & Negative Trade-offs) */}
        <ImpactSummary
          baselineMetrics={baseline.metrics}
          modifiedMetrics={modified.metrics}
          roadImpacts={modified.roadImpacts}
          modifications={modifications}
        />

        {/* Primary Charts Row */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <VolumeTimelineChart data={modified.hourlySeries} />
          <SpeedTransitComparisonChart data={modified.hourlySeries} />
        </section>

        {/* Congestion Distribution + Secondary Indicators */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2">
            <CongestionDistributionChart roadImpacts={modified.roadImpacts} />
          </div>
          <div className="p-4 rounded bg-[#151E28] border border-[#263342] flex flex-col justify-between gap-3">
            <div>
              <h3 className="text-xs font-semibold text-[#E8EDF3]">
                Environmental & Intersection Telemetry
              </h3>
              <p className="text-[11px] text-[#8A9AAA] mt-0.5">
                Secondary network externalities from scenario changes
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="p-2.5 rounded bg-[#0E141C] border border-[#263342] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#8A9AAA]">Estimated CO₂ Output</div>
                  <div className="text-xs font-mono text-[#6B7E91]">
                    Base: {formatNumber(baseline.metrics.co2EmissionsKgPerHr)} kg/hr
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono font-semibold text-[#E8EDF3] tabular-nums">
                    {formatNumber(modified.metrics.co2EmissionsKgPerHr)} kg/hr
                  </div>
                  <div
                    className={clsx(
                      'text-[10px] font-mono',
                      modified.metrics.co2EmissionsKgPerHr <=
                        baseline.metrics.co2EmissionsKgPerHr
                        ? 'text-[#4ADE80]'
                        : 'text-[#F87171]'
                    )}
                  >
                    {pct(
                      modified.metrics.co2EmissionsKgPerHr,
                      baseline.metrics.co2EmissionsKgPerHr
                    ).toFixed(1)}
                    %
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#0E141C] border border-[#263342] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#8A9AAA]">Avg. Signal Delay</div>
                  <div className="text-xs font-mono text-[#6B7E91]">
                    Base: {baseline.metrics.avgIntersectionDelaySec}s / veh
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono font-semibold text-[#E8EDF3] tabular-nums">
                    {modified.metrics.avgIntersectionDelaySec}s / veh
                  </div>
                  <div
                    className={clsx(
                      'text-[10px] font-mono',
                      modified.metrics.avgIntersectionDelaySec <=
                        baseline.metrics.avgIntersectionDelaySec
                        ? 'text-[#4ADE80]'
                        : 'text-[#F87171]'
                    )}
                  >
                    {pct(
                      modified.metrics.avgIntersectionDelaySec,
                      baseline.metrics.avgIntersectionDelaySec
                    ).toFixed(1)}
                    %
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#0E141C] border border-[#263342] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#8A9AAA]">Severely Congested Road</div>
                  <div className="text-xs font-mono text-[#6B7E91]">
                    Base: {baseline.metrics.congestedRoadKm} km
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono font-semibold text-[#E8EDF3] tabular-nums">
                    {modified.metrics.congestedRoadKm} km
                  </div>
                  <div
                    className={clsx(
                      'text-[10px] font-mono',
                      modified.metrics.congestedRoadKm <= baseline.metrics.congestedRoadKm
                        ? 'text-[#4ADE80]'
                        : 'text-[#F59E0B]'
                    )}
                  >
                    {(
                      modified.metrics.congestedRoadKm - baseline.metrics.congestedRoadKm
                    ).toFixed(2)}{' '}
                    km
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Road-Level Impact Analysis Table */}
        <section className="rounded bg-[#151E28] border border-[#263342] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#263342] flex items-center justify-between">
            <div>
              <h3 className="text-xs font-semibold text-[#E8EDF3]">
                Road-Level Impact Analysis
              </h3>
              <p className="text-[11px] text-[#8A9AAA]">
                Click any corridor row to inspect it directly inside the Simulation Workspace.
              </p>
            </div>
            <span className="text-[10px] font-mono text-[#6B7E91]">
              {modified.roadImpacts.length} SEGMENTS
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#263342] bg-[#111820] text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA]">
                  <th className="py-2.5 px-4">Corridor</th>
                  <th className="py-2.5 px-3 text-right">Vol (Base → Mod)</th>
                  <th className="py-2.5 px-3 text-right">Speed (km/h)</th>
                  <th className="py-2.5 px-3 text-right">V/C Load</th>
                  <th className="py-2.5 px-3">Assessment</th>
                  <th className="py-2.5 px-4">Driver / Trade-Off Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#263342]/70 text-xs">
                {modified.roadImpacts.map((row) => (
                  <tr
                    key={row.roadId}
                    onClick={() => {
                      selectTarget({ type: 'road', id: row.roadId });
                      setActivePage('simulations');
                    }}
                    className="hover:bg-[#1B2633]/70 transition-colors cursor-pointer"
                  >
                    <td className="py-2.5 px-4">
                      <div className="font-medium text-[#E8EDF3] flex items-center gap-1.5">
                        {row.roadName}
                        <SlidersHorizontal className="w-3 h-3 text-[#5C6E80]" />
                      </div>
                      <div className="text-[10px] text-[#6B7E91]">
                        {formatRoadType(row.roadType)}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[11px] text-[#C5D1DD]">
                      {formatNumber(row.baselineVolume)} →{' '}
                      <span className="text-[#E8EDF3] font-semibold">
                        {formatNumber(row.modifiedVolume)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[11px]">
                      <span className="text-[#8A9AAA]">{row.baselineSpeed.toFixed(1)} → </span>
                      <span
                        className={clsx(
                          'font-semibold',
                          row.modifiedSpeed >= row.baselineSpeed
                            ? 'text-[#4ADE80]'
                            : 'text-[#F87171]'
                        )}
                      >
                        {row.modifiedSpeed.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[11px]">
                      <span className="text-[#8A9AAA]">{row.baselineCongestion}% → </span>
                      <span
                        className={clsx(
                          'font-semibold',
                          row.modifiedCongestion > row.baselineCongestion + 4
                            ? 'text-[#F87171]'
                            : row.modifiedCongestion < row.baselineCongestion - 4
                              ? 'text-[#4ADE80]'
                              : 'text-[#E8EDF3]'
                        )}
                      >
                        {row.modifiedCongestion}%
                      </span>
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
                              ? 'Trade-Off'
                              : 'Stable'}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-4 text-[11px] text-[#8A9AAA] max-w-xs">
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
