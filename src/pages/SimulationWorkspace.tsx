import React, { useMemo, useState } from 'react';
import { Search, FolderGit2, X } from 'lucide-react';
import { CITY_NETWORKS } from '../data/mockTrafficData';
import { useAppStore } from '../store/useAppStore';
import {
  getActiveModifications,
  getActiveSimulation,
  useScenarioStore,
} from '../store/useScenarioStore';
import { computeNetworkState } from '../utils/trafficModel';
import { getCongestionColor } from '../utils/formatters';
import { MapView } from '../components/map/MapView';
import { MapLayers } from '../components/map/MapLayers';
import { MapLegend } from '../components/map/MapLegend';
import { ScenarioEditor } from '../components/simulation/ScenarioEditor';
import { SimulationControls } from '../components/simulation/SimulationControls';

export const SimulationWorkspace: React.FC = () => {
  const leftPanelOpen = useAppStore((s) => s.leftPanelOpen);
  const setLeftPanelOpen = useAppStore((s) => s.setLeftPanelOpen);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const setRightPanelOpen = useAppStore((s) => s.setRightPanelOpen);

  const activeSim = useScenarioStore(getActiveSimulation);
  const setActiveScenario = useScenarioStore((s) => s.setActiveScenario);
  const layers = useScenarioStore((s) => s.layers);
  const selectedTarget = useScenarioStore((s) => s.selectedTarget);
  const selectTarget = useScenarioStore((s) => s.selectTarget);
  const viewMode = useScenarioStore((s) => s.viewMode);
  const runState = useScenarioStore((s) => s.runState);

  const [corridorQuery, setCorridorQuery] = useState('');

  const network = CITY_NETWORKS[activeSim.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
  const modifications = getActiveModifications(activeSim);

  // Compute both baseline and active scenario states reactively
  const baselineResult = useMemo(
    () => computeNetworkState(network, modifications, runState.timeOfDayMinutes, false),
    [network, modifications, runState.timeOfDayMinutes]
  );

  const modifiedResult = useMemo(
    () => computeNetworkState(network, modifications, runState.timeOfDayMinutes, true),
    [network, modifications, runState.timeOfDayMinutes]
  );

  const activeResult = viewMode === 'baseline' ? baselineResult : modifiedResult;

  const filteredRoads = useMemo(() => {
    const q = corridorQuery.trim().toLowerCase();
    if (!q) return network.roads.slice(0, 8);
    return network.roads.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q)
    );
  }, [network.roads, corridorQuery]);

  return (
    <div className="h-full flex flex-col overflow-hidden bg-[#0B0F14]">
      {/* Main 3-column GIS workspace body */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* LEFT SIDEBAR: Project, Scenario Switcher, Layers & Legend */}
        {leftPanelOpen && (
          <aside className="w-[260px] shrink-0 h-full bg-[#111820] border-r border-[#263342] flex flex-col z-20 absolute md:relative left-0 top-0 bottom-0 shadow-2xl md:shadow-none">
            <div className="px-3.5 py-2.5 border-b border-[#263342] bg-[#151E28] flex items-start justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                  <FolderGit2 className="w-3 h-3" />
                  <span>{activeSim.cityName}</span>
                </div>
                <h2 className="text-xs font-semibold text-[#E8EDF3] truncate mt-0.5">
                  {activeSim.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLeftPanelOpen(false)}
                className="p-1 text-[#8A9AAA] hover:text-[#E8EDF3] rounded md:hidden cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              {/* Scenario Branch Selector */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA]">
                  Active Scenario Branch
                </label>
                <select
                  value={activeSim.activeScenarioId}
                  onChange={(e) => setActiveScenario(e.target.value)}
                  className="w-full h-8 px-2 bg-[#0B0F14] border border-[#263342] rounded text-xs text-[#E8EDF3] focus:outline-none focus:border-[#38BDF8] cursor-pointer"
                >
                  {activeSim.scenarios
                    .filter((s) => !s.isBaseline)
                    .map((sc) => (
                      <option key={sc.id} value={sc.id}>
                        {sc.name}
                      </option>
                    ))}
                </select>
              </div>

              {/* Layer Controls */}
              <MapLayers />

              {/* Legend */}
              <MapLegend />

              {/* Quick Corridor Selector */}
              <div className="space-y-2 pt-1 border-t border-[#263342]">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA]">
                  Corridor Directory ({network.roads.length})
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#5C6E80] absolute left-2.5 top-2" />
                  <input
                    type="text"
                    value={corridorQuery}
                    onChange={(e) => setCorridorQuery(e.target.value)}
                    placeholder="Filter roads..."
                    className="w-full h-7 pl-8 pr-2 bg-[#0B0F14] border border-[#263342] rounded text-[11px] text-[#E8EDF3] placeholder-[#5C6E80] focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
                <div className="space-y-1 max-h-44 overflow-y-auto pr-0.5">
                  {filteredRoads.map((road) => {
                    const st = activeResult.roadStates[road.id];
                    const isSelected =
                      selectedTarget?.type === 'road' && selectedTarget.id === road.id;
                    return (
                      <button
                        key={road.id}
                        type="button"
                        onClick={() => selectTarget({ type: 'road', id: road.id })}
                        className={`w-full px-2 py-1.5 rounded border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#38BDF8]/12 border-[#38BDF8]/50 text-[#E8EDF3]'
                            : 'bg-[#0E141C] border-transparent hover:border-[#263342] text-[#8A9AAA]'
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

        {/* CENTER: Interactive GIS Map Canvas */}
        <main className="flex-1 min-w-0 h-full relative">
          <MapView
            network={network}
            roadStates={activeResult.roadStates}
            layers={layers}
            selectedTarget={selectedTarget}
            onSelectTarget={selectTarget}
            viewMode={viewMode}
            isSimulating={runState.status === 'running'}
          />
        </main>

        {/* RIGHT SIDEBAR: Scenario Editor & Inspector */}
        {rightPanelOpen && (
          <aside className="w-[330px] shrink-0 h-full z-20 absolute lg:relative right-0 top-0 bottom-0 shadow-2xl lg:shadow-none">
            <div className="h-full relative">
              <button
                type="button"
                onClick={() => setRightPanelOpen(false)}
                className="lg:hidden absolute top-2 right-2 z-30 p-1 text-[#8A9AAA] hover:text-[#E8EDF3] bg-[#151E28] rounded cursor-pointer"
                aria-label="Close scenario inspector"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <ScenarioEditor
                network={network}
                roadStates={activeResult.roadStates}
                selectedTarget={selectedTarget}
                modifications={modifications}
                isBaselineView={viewMode === 'baseline'}
              />
            </div>
          </aside>
        )}
      </div>

      {/* BOTTOM PANEL: Collapsible Simulation Controls */}
      <SimulationControls
        metrics={activeResult.metrics}
        baselineMetrics={baselineResult.metrics}
      />
    </div>
  );
};
