import React, { useMemo, useState } from 'react';
import { Search, MapPin, Bus, ArrowRight, TrafficCone } from 'lucide-react';
import { AVAILABLE_CITIES, CITY_NETWORKS } from '../data/mockTrafficData';
import { useAppStore } from '../store/useAppStore';
import { useScenarioStore } from '../store/useScenarioStore';
import { computeNetworkState } from '../utils/trafficModel';
import {
  formatNumber,
  formatRoadType,
  getCongestionColor,
  getCongestionLabel,
} from '../utils/formatters';
import { MapView } from '../components/map/MapView';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const ExploreMap: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const layers = useScenarioStore((s) => s.layers);
  const simulations = useScenarioStore((s) => s.simulations);
  const selectSimulation = useScenarioStore((s) => s.selectSimulation);
  const selectTarget = useScenarioStore((s) => s.selectTarget);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);

  const [cityId, setCityId] = useState('hyderabad-hitec');
  const [searchQuery, setSearchQuery] = useState('');
  const [localSelected, setLocalSelected] = useState<{
    type: 'road' | 'intersection';
    id: string;
  } | null>({ type: 'road', id: 'hyd-hitec-main' });

  const network = CITY_NETWORKS[cityId] ?? CITY_NETWORKS['hyderabad-hitec'];

  const baseline = useMemo(
    () => computeNetworkState(network, [], 510, false),
    [network]
  );

  const filteredRoads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return network.roads;
    return network.roads.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q) ||
        r.roadType.toLowerCase().includes(q)
    );
  }, [network.roads, searchQuery]);

  const handleCityChange = (nextCityId: string) => {
    setCityId(nextCityId);
    const nextNet = CITY_NETWORKS[nextCityId];
    setLocalSelected(nextNet?.roads[0] ? { type: 'road', id: nextNet.roads[0].id } : null);
  };

  const handleOpenInSimulator = () => {
    const matchingSim = simulations.find((s) => s.cityId === cityId);
    if (matchingSim) {
      selectSimulation(matchingSim.id);
      if (localSelected) selectTarget(localSelected);
      setActivePage('simulations');
    } else {
      setCreateModalOpen(true);
    }
  };

  return (
    <div className="h-full flex overflow-hidden bg-[#0B0F14]">
      {/* Left Explorer Panel */}
      <aside className="w-[320px] shrink-0 h-full bg-[#111820] border-r border-[#263342] flex flex-col">
        <div className="p-3.5 border-b border-[#263342] bg-[#151E28] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#E8EDF3]">City Network Explorer</span>
            <Badge tone="accent">OSM Live</Badge>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {AVAILABLE_CITIES.map((city) => (
              <button
                key={city.cityId}
                type="button"
                onClick={() => handleCityChange(city.cityId)}
                className={`px-2.5 py-1.5 rounded text-xs font-medium border text-left transition-colors cursor-pointer ${
                  city.cityId === cityId
                    ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#E8EDF3]'
                    : 'bg-[#0B0F14] border-[#263342] text-[#8A9AAA] hover:text-[#E8EDF3]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#38BDF8] shrink-0" />
                  <span className="truncate">{city.cityName}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#5C6E80] absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search corridors or districts..."
              className="w-full h-8 pl-8 pr-2.5 bg-[#0B0F14] border border-[#263342] rounded text-xs text-[#E8EDF3] placeholder-[#5C6E80] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        </div>

        {/* Network summary strip */}
        <div className="px-3.5 py-2 border-b border-[#263342] bg-[#0E141C] flex items-center justify-between text-[11px] font-mono text-[#8A9AAA]">
          <span>{network.roads.length} corridors</span>
          <span>{network.intersections.length} signals</span>
          <span>{network.busRoutes.length} BRT lines</span>
        </div>

        {/* Corridor list */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
          {filteredRoads.map((road) => {
            const st = baseline.roadStates[road.id];
            const isSelected =
              localSelected?.type === 'road' && localSelected.id === road.id;
            return (
              <button
                key={road.id}
                type="button"
                onClick={() => setLocalSelected({ type: 'road', id: road.id })}
                className={`w-full p-2.5 rounded border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#151E28] border-[#38BDF8]/60'
                    : 'bg-[#0E141C] border-[#263342]/70 hover:border-[#36495E]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium text-[#E8EDF3] leading-snug">
                    {road.name}
                  </span>
                  {st && (
                    <span
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0"
                      style={{
                        color: getCongestionColor(st.congestionLevel),
                        backgroundColor: `${getCongestionColor(st.congestionLevel)}18`,
                      }}
                    >
                      {getCongestionLabel(st.congestionLevel)}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#8A9AAA]">
                  <span>{formatRoadType(road.roadType)}</span>
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    {road.hasBusRoute && (
                      <span className="inline-flex items-center gap-0.5 text-[#A78BFA]">
                        <Bus className="w-3 h-3" /> Bus
                      </span>
                    )}
                    <span>{formatNumber(st?.volumeVph ?? road.baseVolumeVph)} vph</span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Intersections section */}
          <div className="pt-2 pb-1 px-1 text-[10px] font-mono uppercase tracking-wider text-[#6B7E91] flex items-center gap-1.5">
            <TrafficCone className="w-3 h-3 text-[#22C55E]" />
            Signalized Intersections ({network.intersections.length})
          </div>
          {network.intersections.map((node) => {
            const isSelected =
              localSelected?.type === 'intersection' && localSelected.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setLocalSelected({ type: 'intersection', id: node.id })}
                className={`w-full px-2.5 py-2 rounded border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#151E28] border-[#38BDF8]/60'
                    : 'bg-[#0E141C] border-[#263342]/70 hover:border-[#36495E]'
                }`}
              >
                <span className="text-xs text-[#E8EDF3] truncate">{node.name}</span>
                <span className="text-[10px] font-mono text-[#8A9AAA] shrink-0">
                  {node.signalTiming.cycleLengthSec}s
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-3 border-t border-[#263342] bg-[#151E28]">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={handleOpenInSimulator}
          >
            Simulate Changes on {network.cityName}
          </Button>
        </div>
      </aside>

      {/* Main Explore Map View */}
      <main className="flex-1 min-w-0 h-full relative">
        <MapView
          network={network}
          roadStates={baseline.roadStates}
          layers={layers}
          selectedTarget={localSelected}
          onSelectTarget={setLocalSelected}
          viewMode="baseline"
        />
      </main>
    </div>
  );
};
