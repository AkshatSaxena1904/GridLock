import React, { useMemo, useState } from 'react';
import { Search, MapPin, Bus, ArrowRight, AlertTriangle } from 'lucide-react';
import { AVAILABLE_CITIES, CITY_NETWORKS } from '../data/cities';
import { simulationEngine } from '../services/simulationEngine';
import { useAppStore } from '../store/useAppStore';
import { useProjectStore } from '../store/useProjectStore';
import {
  formatNumber,
  formatRoadType,
  getCongestionColor,
  getCongestionLabel,
} from '../utils/formatters';
import { MapView } from '../components/map/MapView';
import { VehicleMixBar } from '../components/network/VehicleMixBar';
import { Button } from '../components/common/Button';

export const NetworkIntelligence: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);
  const layers = useProjectStore((s) => s.layers);
  const projects = useProjectStore((s) => s.projects);
  const selectProject = useProjectStore((s) => s.selectProject);
  const selectTarget = useProjectStore((s) => s.selectTarget);

  const [cityId, setCityId] = useState('hyderabad-hitec');
  const [searchQuery, setSearchQuery] = useState('');
  const [localSelected, setLocalSelected] = useState<{
    type: 'road' | 'intersection';
    id: string;
  } | null>({ type: 'road', id: 'hyd-hitec-main' });

  const network = CITY_NETWORKS[cityId] ?? CITY_NETWORKS['hyderabad-hitec'];

  const baselineAssessment = useMemo(
    () =>
      simulationEngine.evaluateAssessment(
        'explore',
        'baseline',
        network,
        [],
        570 // 09:30 AM IST peak
      ),
    [network]
  );

  const rankedRoads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...network.roads]
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.locality.toLowerCase().includes(q) ||
          r.roadType.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const ca = baselineAssessment.baselineFlows[a.id]?.congestionScore ?? 0;
        const cb = baselineAssessment.baselineFlows[b.id]?.congestionScore ?? 0;
        return cb - ca;
      });
  }, [network.roads, searchQuery, baselineAssessment.baselineFlows]);

  const selectedRoad =
    localSelected?.type === 'road'
      ? network.roads.find((r) => r.id === localSelected.id)
      : undefined;
  const selectedFlow = selectedRoad
    ? baselineAssessment.baselineFlows[selectedRoad.id]
    : undefined;
  const selectedJunction =
    localSelected?.type === 'intersection'
      ? network.intersections.find((i) => i.id === localSelected.id)
      : undefined;

  const handleCityChange = (nextCityId: string) => {
    setCityId(nextCityId);
    const nextNet = CITY_NETWORKS[nextCityId];
    setLocalSelected(nextNet?.roads[0] ? { type: 'road', id: nextNet.roads[0].id } : null);
  };

  const handleOpenInDesigner = () => {
    const matching = projects.find((p) => p.cityId === cityId);
    if (matching) {
      selectProject(matching.id);
      if (localSelected) selectTarget(localSelected);
      setActivePage('interventions');
    } else {
      setCreateModalOpen(true);
    }
  };

  return (
    <div className="h-full flex overflow-hidden bg-[#0B1016]">
      {/* Left Network Diagnostics Sidebar */}
      <aside className="w-[340px] shrink-0 h-full bg-[#0D141C] border-r border-[#253341] flex flex-col">
        <div className="p-3.5 border-b border-[#253341] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[13px] font-semibold text-[#E7EDF4]">
                Network Intelligence
              </div>
              <div className="text-[11px] text-[#738496]">{network.authorityLabel}</div>
            </div>
            <span className="text-[10px] font-mono text-[#38BDF8] bg-[#38BDF8]/10 px-1.5 py-0.5 rounded">
              09:30 IST
            </span>
          </div>

          {/* City selector pills */}
          <div className="grid grid-cols-3 gap-1.5">
            {AVAILABLE_CITIES.map((city) => (
              <button
                key={city.cityId}
                type="button"
                onClick={() => handleCityChange(city.cityId)}
                className={`px-2 py-1.5 rounded-[5px] text-[11px] font-medium border text-left transition-colors cursor-pointer truncate ${
                  city.cityId === cityId
                    ? 'bg-[#182330] border-[#38BDF8]/70 text-[#E7EDF4]'
                    : 'bg-[#0B1016] border-[#253341]/80 text-[#91A0AF] hover:text-[#E7EDF4]'
                }`}
              >
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-[#38BDF8] shrink-0" />
                  <span className="truncate">{city.cityName}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#5F7184] absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search corridors, junctions, localities..."
              className="w-full h-8 pl-8 pr-2.5 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] placeholder-[#5F7184] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        </div>

        {/* Selected Corridor / Junction Deep Diagnostics */}
        <div className="p-3.5 border-b border-[#253341] bg-[#121B25]/70 space-y-3 shrink-0">
          {selectedRoad && selectedFlow ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[#E7EDF4] leading-snug">
                    {selectedRoad.name}
                  </div>
                  <div className="text-[11px] text-[#91A0AF] mt-0.5">
                    {selectedRoad.locality} · {formatRoadType(selectedRoad.roadType)} ·{' '}
                    {selectedRoad.carriagewayWidthM}m road / {selectedRoad.footpathWidthM}m footpath
                  </div>
                </div>
                <span
                  className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded border shrink-0"
                  style={{
                    color: getCongestionColor(selectedFlow.congestionLevel),
                    borderColor: `${getCongestionColor(selectedFlow.congestionLevel)}44`,
                    backgroundColor: `${getCongestionColor(selectedFlow.congestionLevel)}14`,
                  }}
                >
                  LOS {selectedFlow.levelOfService}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
                  <div className="text-[10px] text-[#738496]">PCU Load</div>
                  <div className="font-mono font-semibold text-[#E7EDF4] tabular-nums mt-0.5">
                    {formatNumber(selectedFlow.pcuPerHour)}
                  </div>
                </div>
                <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
                  <div className="text-[10px] text-[#738496]">Avg Speed</div>
                  <div className="font-mono font-semibold text-[#E7EDF4] tabular-nums mt-0.5">
                    {selectedFlow.avgSpeedKmh} km/h
                  </div>
                </div>
                <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
                  <div className="text-[10px] text-[#738496]">Bus Speed</div>
                  <div className="font-mono font-semibold text-[#A78BFA] tabular-nums mt-0.5">
                    {selectedRoad.hasBusRoute ? `${selectedFlow.busSpeedKmh} km/h` : '—'}
                  </div>
                </div>
              </div>

              <VehicleMixBar composition={selectedFlow.composition} compact />
            </>
          ) : selectedJunction ? (
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[#E7EDF4]">
                    {selectedJunction.name}
                  </div>
                  <div className="text-[11px] text-[#91A0AF] mt-0.5">
                    {selectedJunction.locality} · Cycle {selectedJunction.signalTiming.cycleLengthSec}s
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
                  <div className="text-[10px] text-[#738496]">Avg Delay</div>
                  <div className="font-mono font-semibold text-[#F59E0B] tabular-nums mt-0.5">
                    {selectedJunction.avgDelaySec}s
                  </div>
                </div>
                <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
                  <div className="text-[10px] text-[#738496]">Queue</div>
                  <div className="font-mono font-semibold text-[#E7EDF4] tabular-nums mt-0.5">
                    {selectedJunction.queueLengthMeters} m
                  </div>
                </div>
                <div className="p-2 rounded-[5px] bg-[#0B1016] border border-[#253341]/70">
                  <div className="text-[10px] text-[#738496]">Walkers</div>
                  <div className="font-mono font-semibold text-[#E7EDF4] tabular-nums mt-0.5">
                    {formatNumber(selectedJunction.pedestrianVolumePph)}/h
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Bottleneck-Ranked Corridor List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          <div className="px-1 pb-1 flex items-center justify-between text-[11px] text-[#738496]">
            <span className="inline-flex items-center gap-1.5">
              <AlertTriangle className="w-3 h-3 text-[#F59E0B]" />
              Corridors ranked by congestion
            </span>
            <span className="font-mono">{rankedRoads.length}</span>
          </div>

          {rankedRoads.map((road) => {
            const st = baselineAssessment.baselineFlows[road.id];
            const isSelected =
              localSelected?.type === 'road' && localSelected.id === road.id;
            return (
              <button
                key={road.id}
                type="button"
                onClick={() => setLocalSelected({ type: 'road', id: road.id })}
                className={`w-full p-2.5 rounded-[5px] border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#121B25] border-[#38BDF8]/60'
                    : 'bg-[#0B1016] border-[#253341]/70 hover:border-[#34475B]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#E7EDF4] leading-snug">
                    {road.name}
                  </span>
                  {st && (
                    <span
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0"
                      style={{
                        color: getCongestionColor(st.congestionLevel),
                        backgroundColor: `${getCongestionColor(st.congestionLevel)}16`,
                      }}
                    >
                      {getCongestionLabel(st.congestionLevel)}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#91A0AF]">
                  <span>{road.locality}</span>
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    {road.hasBusRoute && (
                      <span className="inline-flex items-center gap-0.5 text-[#A78BFA]">
                        <Bus className="w-3 h-3" /> Bus
                      </span>
                    )}
                    <span>{formatNumber(st?.pcuPerHour ?? 0)} PCU/h</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-3 border-t border-[#253341] bg-[#0D141C]">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={handleOpenInDesigner}
          >
            Design Interventions in {network.cityName}
          </Button>
        </div>
      </aside>

      {/* Main GIS Map */}
      <main className="flex-1 min-w-0 h-full relative">
        <MapView
          network={network}
          roadStates={baselineAssessment.baselineFlows}
          layers={layers}
          selectedTarget={localSelected}
          onSelectTarget={setLocalSelected}
          viewMode="baseline"
        />
      </main>
    </div>
  );
};
