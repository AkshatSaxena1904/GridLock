import React, { useMemo, useState } from 'react';
import { Search, Sliders, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useProjectStore } from '../store/useProjectStore';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import { formatInrCrore, getCongestionColor } from '../utils/formatters';
import { MapView } from '../components/map/MapView';
import { MapLayers } from '../components/map/MapLayers';
import { MapLegend } from '../components/map/MapLegend';
import { TargetInspector } from '../components/interventions/TargetInspector';
import { InterventionForm } from '../components/interventions/InterventionForm';
import { InterventionCard } from '../components/interventions/InterventionCard';
import { SimulationControls } from '../components/interventions/SimulationControls';
import { Badge } from '../components/common/Badge';

export const InterventionDesigner: React.FC = () => {
  const leftPanelOpen = useAppStore((s) => s.leftPanelOpen);
  const setLeftPanelOpen = useAppStore((s) => s.setLeftPanelOpen);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const setRightPanelOpen = useAppStore((s) => s.setRightPanelOpen);

  const setActiveScenario = useProjectStore((s) => s.setActiveScenario);
  const layers = useProjectStore((s) => s.layers);
  const selectedTarget = useProjectStore((s) => s.selectedTarget);
  const selectTarget = useProjectStore((s) => s.selectTarget);
  const viewMode = useProjectStore((s) => s.viewMode);
  const runState = useProjectStore((s) => s.runState);
  const toggleIntervention = useProjectStore((s) => s.toggleIntervention);
  const removeIntervention = useProjectStore((s) => s.removeIntervention);
  const clearInterventions = useProjectStore((s) => s.clearInterventions);

  const { project, network, interventions, assessment } = useComputedAssessment();

  const [corridorQuery, setCorridorQuery] = useState('');

  const activeFlows =
    viewMode === 'baseline' ? assessment.baselineFlows : assessment.modifiedFlows;
  const activeMetrics =
    viewMode === 'baseline' ? assessment.baselineMetrics : assessment.modifiedMetrics;

  const filteredRoads = useMemo(() => {
    const q = corridorQuery.trim().toLowerCase();
    if (!q) return network.roads;
    return network.roads.filter(
      (r) =>
        r.name.toLowerCase().includes(q) || r.locality.toLowerCase().includes(q)
    );
  }, [network.roads, corridorQuery]);

  return (
    <div className="h-full flex flex-col overflow-hidden bg-[#0B1016]">
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* LEFT PANEL: Scenario Selector, Layers, Legend & Corridor Directory */}
        {leftPanelOpen && (
          <aside className="w-[260px] shrink-0 h-full bg-[#0D141C] border-r border-[#253341] flex flex-col z-20 absolute md:relative left-0 top-0 bottom-0 shadow-2xl md:shadow-none">
            <div className="px-3.5 py-3 border-b border-[#253341] flex items-start justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <div className="text-[11px] text-[#38BDF8] font-mono">
                  {project.code} · {project.cityName}
                </div>
                <h2 className="text-[13px] font-semibold text-[#E7EDF4] truncate mt-0.5">
                  {project.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLeftPanelOpen(false)}
                className="p-1 text-[#91A0AF] hover:text-[#E7EDF4] rounded md:hidden cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
              {/* Scenario selector */}
              <div className="space-y-1.5">
                <label className="block text-[12px] font-medium text-[#E7EDF4]">
                  Active scenario
                </label>
                <select
                  value={project.activeScenarioId}
                  onChange={(e) => setActiveScenario(e.target.value)}
                  className="w-full h-8 px-2.5 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] focus:outline-none focus:border-[#38BDF8] cursor-pointer"
                >
                  {project.scenarios
                    .filter((s) => !s.isBaseline)
                    .map((sc) => (
                      <option key={sc.id} value={sc.id}>
                        {sc.name}
                      </option>
                    ))}
                </select>
              </div>

              <MapLayers />
              <MapLegend />

              {/* Corridor quick directory */}
              <div className="space-y-2 pt-2 border-t border-[#253341]/70">
                <div className="text-[12px] font-medium text-[#E7EDF4]">
                  Corridors ({network.roads.length})
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#5F7184] absolute left-2.5 top-2" />
                  <input
                    type="text"
                    value={corridorQuery}
                    onChange={(e) => setCorridorQuery(e.target.value)}
                    placeholder="Filter roads or localities..."
                    className="w-full h-7 pl-8 pr-2 bg-[#0B1016] border border-[#253341] rounded-[5px] text-[11px] text-[#E7EDF4] placeholder-[#5F7184] focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
                <div className="space-y-1 max-h-44 overflow-y-auto pr-0.5">
                  {filteredRoads.map((road) => {
                    const st = activeFlows[road.id];
                    const isSelected =
                      selectedTarget?.type === 'road' && selectedTarget.id === road.id;
                    return (
                      <button
                        key={road.id}
                        type="button"
                        onClick={() => selectTarget({ type: 'road', id: road.id })}
                        className={`w-full px-2 py-1.5 rounded-[5px] border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#121B25] border-[#38BDF8]/55 text-[#E7EDF4]'
                            : 'bg-[#0B1016] border-transparent hover:border-[#253341] text-[#91A0AF]'
                        }`}
                      >
                        <span className="text-[11px] truncate">{road.name}</span>
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            backgroundColor: st
                              ? getCongestionColor(st.congestionLevel)
                              : '#22C55E',
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* CENTER: Shared MapLibre + deck.gl GIS Canvas */}
        <main className="flex-1 min-w-0 h-full relative">
          <MapView
            network={network}
            roadStates={activeFlows}
            layers={layers}
            selectedTarget={selectedTarget}
            onSelectTarget={selectTarget}
            viewMode={viewMode}
            isSimulating={runState.status === 'running'}
          />
        </main>

        {/* RIGHT PANEL: Inspector + Modular Indian Intervention Designer */}
        {rightPanelOpen && (
          <aside className="w-[340px] shrink-0 h-full bg-[#0D141C] border-l border-[#253341] flex flex-col z-20 absolute lg:relative right-0 top-0 bottom-0 shadow-2xl lg:shadow-none">
            <div className="px-3.5 py-2.5 border-b border-[#253341] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span className="text-[13px] font-semibold text-[#E7EDF4]">
                  Intervention Designer
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={viewMode === 'baseline' ? 'neutral' : 'accent'}>
                  {viewMode === 'baseline'
                    ? 'Baseline'
                    : `${interventions.filter((m) => m.enabled).length} Active`}
                </Badge>
                <button
                  type="button"
                  onClick={() => setRightPanelOpen(false)}
                  className="lg:hidden p-1 text-[#91A0AF] hover:text-[#E7EDF4] cursor-pointer"
                  aria-label="Close panel"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
              <TargetInspector
                network={network}
                flows={activeFlows}
                selectedTarget={selectedTarget}
                isBaselineView={viewMode === 'baseline'}
              />

              <InterventionForm network={network} selectedTarget={selectedTarget} />

              {/* Active Interventions List */}
              <section className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#E7EDF4]">
                    Scenario interventions ({interventions.length})
                  </span>
                  <div className="flex items-center gap-2.5">
                    {interventions.length > 0 && (
                      <span className="text-[11px] font-mono text-[#91A0AF]">
                        {formatInrCrore(assessment.estimatedCapexInrCrore)}
                      </span>
                    )}
                    {interventions.length > 0 && (
                      <button
                        type="button"
                        onClick={clearInterventions}
                        className="text-[11px] text-[#91A0AF] hover:text-[#EF4444] transition-colors cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {interventions.length === 0 ? (
                  <div className="p-3 rounded-[5px] bg-[#0B1016] border border-dashed border-[#253341] text-center text-[11px] text-[#738496]">
                    No interventions configured. Choose a road or junction and apply an
                    intervention above.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {interventions.map((item) => (
                      <InterventionCard
                        key={item.id}
                        intervention={item}
                        onToggle={toggleIntervention}
                        onRemove={removeIntervention}
                        onFocusTarget={selectTarget}
                      />
                    ))}
                  </div>
                )}
              </section>
            </div>
          </aside>
        )}
      </div>

      <SimulationControls
        metrics={activeMetrics}
        baselineMetrics={assessment.baselineMetrics}
      />
    </div>
  );
};
