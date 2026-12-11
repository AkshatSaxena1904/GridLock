import React, { useState, useEffect } from 'react';
import {
  Bus,
  Ban,
  TrafficCone,
  Gauge,
  Plus,
  X,
  Activity,
  Navigation,
  AlertTriangle,
  Sliders,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { clsx } from 'clsx';
import type {
  CityNetwork,
  ModificationType,
  ScenarioModification,
} from '../../types/simulation';
import type { ComputedRoadState } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useScenarioStore';
import { useScenarioStore } from '../../store/useScenarioStore';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ModificationCard } from './ModificationCard';
import {
  formatDelta,
  formatNumber,
  formatRoadType,
  getCongestionColor,
  getCongestionLabel,
} from '../../utils/formatters';

interface ScenarioEditorProps {
  network: CityNetwork;
  roadStates: Record<string, ComputedRoadState>;
  selectedTarget: SelectedTarget | null;
  modifications: ScenarioModification[];
  isBaselineView: boolean;
}

export const ScenarioEditor: React.FC<ScenarioEditorProps> = ({
  network,
  roadStates,
  selectedTarget,
  modifications,
  isBaselineView,
}) => {
  const addModification = useScenarioStore((s) => s.addModification);
  const removeModification = useScenarioStore((s) => s.removeModification);
  const toggleModification = useScenarioStore((s) => s.toggleModification);
  const selectTarget = useScenarioStore((s) => s.selectTarget);
  const clearModifications = useScenarioStore((s) => s.clearModifications);

  const [activeModForm, setActiveModForm] = useState<ModificationType | null>(null);

  // Bus lane form state
  const [busDirection, setBusDirection] = useState<'inbound' | 'outbound' | 'bidirectional'>('bidirectional');
  const [busEnforcement, setBusEnforcement] = useState<'dedicated_24h' | 'peak_only'>('dedicated_24h');
  const [busLanes, setBusLanes] = useState<1 | 2>(1);

  // Road closure form state
  const [closureType, setClosureType] = useState<'full_pedestrian' | 'emergency_only' | 'peak_hours'>('full_pedestrian');
  const [allowTransit, setAllowTransit] = useState(true);

  // Signal timing form state
  const [signalNodeId, setSignalNodeId] = useState<string>(network.intersections[0]?.id ?? '');
  const [cycleLength, setCycleLength] = useState(90);
  const [greenSplit, setGreenSplit] = useState(55);
  const [tspEnabled, setTspEnabled] = useState(true);

  // Speed limit form state
  const [newSpeedLimit, setNewSpeedLimit] = useState(30);
  const [trafficCalming, setTrafficCalming] = useState(true);

  const selectedRoad =
    selectedTarget?.type === 'road'
      ? network.roads.find((r) => r.id === selectedTarget.id)
      : undefined;

  const selectedIntersection =
    selectedTarget?.type === 'intersection'
      ? network.intersections.find((i) => i.id === selectedTarget.id)
      : undefined;

  const roadState = selectedRoad ? roadStates[selectedRoad.id] : undefined;

  // Keep defaults aligned when target changes
  useEffect(() => {
    if (selectedIntersection) {
      setSignalNodeId(selectedIntersection.id);
      setCycleLength(selectedIntersection.signalTiming.cycleLengthSec);
      setGreenSplit(selectedIntersection.signalTiming.greenSplitPercent);
      setTspEnabled(selectedIntersection.signalTiming.transitSignalPriority);
    } else if (selectedRoad) {
      setNewSpeedLimit(Math.max(25, selectedRoad.speedLimitKmh - 10));
      const connectedNode = network.intersections.find((i) =>
        i.connectedRoadIds.includes(selectedRoad.id)
      );
      if (connectedNode) {
        setSignalNodeId(connectedNode.id);
      }
    }
  }, [selectedRoad, selectedIntersection, network.intersections]);

  const handleApplyModification = () => {
    if (!activeModForm) return;

    if (activeModForm === 'signal_timing') {
      const targetNode =
        selectedIntersection ??
        network.intersections.find((i) => i.id === signalNodeId) ??
        network.intersections[0];
      if (!targetNode) return;
      addModification({
        targetType: 'intersection',
        targetId: targetNode.id,
        targetName: targetNode.name,
        type: 'signal_timing',
        label: tspEnabled ? 'Adaptive TSP Signal Timing' : 'Signal Phase Retiming',
        summary: `${cycleLength}s cycle · ${greenSplit}% split${tspEnabled ? ' · TSP Active' : ''}`,
        enabled: true,
        config: {
          type: 'signal_timing',
          params: {
            cycleLengthSec: cycleLength,
            greenSplitPercent: greenSplit,
            transitSignalPriority: tspEnabled,
          },
        },
      });
      setActiveModForm(null);
      return;
    }

    const targetRoad = selectedRoad ?? network.roads[0];
    if (!targetRoad) return;

    if (activeModForm === 'bus_lane') {
      addModification({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'bus_lane',
        label: busEnforcement === 'dedicated_24h' ? '24h Dedicated Bus Lane' : 'Peak-Hour Bus Lane',
        summary: `${busLanes} lane · ${busDirection} · ${busEnforcement === 'dedicated_24h' ? '24h' : 'AM/PM peak'}`,
        enabled: true,
        config: {
          type: 'bus_lane',
          params: {
            direction: busDirection,
            enforcement: busEnforcement,
            lanesConverted: busLanes,
          },
        },
      });
    } else if (activeModForm === 'road_closure') {
      const labelMap = {
        full_pedestrian: 'Full Pedestrianization',
        emergency_only: 'Emergency & Service Only',
        peak_hours: 'Peak-Hour Vehicle Restriction',
      };
      addModification({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'road_closure',
        label: labelMap[closureType],
        summary: `${labelMap[closureType]}${allowTransit ? ' · Transit permitted' : ''}`,
        enabled: true,
        config: {
          type: 'road_closure',
          params: {
            closureType,
            allowTransit,
            detourCorridorNote: 'Traffic diverted to parallel arterial corridors',
          },
        },
      });
    } else if (activeModForm === 'speed_limit') {
      addModification({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'speed_limit',
        label: `${newSpeedLimit} km/h Speed Limit`,
        summary: `Limit ${newSpeedLimit} km/h${trafficCalming ? ' · Traffic calming' : ''}`,
        enabled: true,
        config: {
          type: 'speed_limit',
          params: {
            newSpeedLimitKmh: newSpeedLimit,
            trafficCalming,
          },
        },
      });
    }

    setActiveModForm(null);
  };

  return (
    <div className="h-full flex flex-col bg-[#111820] border-l border-[#263342]">
      {/* Header */}
      <div className="px-3.5 py-2.5 border-b border-[#263342] flex items-center justify-between shrink-0 bg-[#151E28]">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span className="text-xs font-semibold text-[#E8EDF3] tracking-tight">
            Scenario Inspector
          </span>
        </div>
        <Badge tone={isBaselineView ? 'neutral' : 'accent'}>
          {isBaselineView ? 'Baseline View' : `${modifications.filter((m) => m.enabled).length} Active`}
        </Badge>
      </div>

      {/* Scrollable editor content */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
        {/* Selected Road or Intersection Telemetry */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA]">
              {selectedRoad ? 'Selected Road Segment' : selectedIntersection ? 'Selected Intersection' : 'Selection'}
            </span>
            {(selectedRoad || selectedIntersection) && (
              <span className="text-[10px] font-mono text-[#5C6E80]">
                {selectedRoad ? selectedRoad.osmWayId : selectedIntersection?.osmNodeId}
              </span>
            )}
          </div>

          {selectedRoad && roadState ? (
            <div className="p-3 rounded bg-[#151E28] border border-[#263342] space-y-3">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[13px] font-semibold text-[#E8EDF3] leading-snug">
                    {selectedRoad.name}
                  </h3>
                  <Badge
                    tone={
                      roadState.congestionLevel === 'low'
                        ? 'success'
                        : roadState.congestionLevel === 'medium'
                          ? 'warning'
                          : roadState.congestionLevel === 'closed'
                            ? 'neutral'
                            : 'danger'
                    }
                    dot
                  >
                    {getCongestionLabel(roadState.congestionLevel)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-[#8A9AAA]">
                  <span>{formatRoadType(selectedRoad.roadType)}</span>
                  <span className="text-[#263342]">•</span>
                  <span>{selectedRoad.district}</span>
                  <span className="text-[#263342]">•</span>
                  <span className="font-mono">{selectedRoad.lanes} lanes</span>
                </div>
              </div>

              {/* Congestion ratio meter */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#8A9AAA]">Volume / Capacity Load</span>
                  <span
                    className="font-mono font-semibold tabular-nums"
                    style={{ color: getCongestionColor(roadState.congestionLevel) }}
                  >
                    {roadState.isClosed
                      ? 'CLOSED'
                      : `${Math.round(roadState.congestionScore * 100)}%`}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-sm bg-[#0B0F14] overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.round(roadState.congestionScore * 100))}%`,
                      backgroundColor: getCongestionColor(roadState.congestionLevel),
                    }}
                  />
                </div>
              </div>

              {/* 4-cell dense telemetry grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Traffic Volume</div>
                  <div className="mt-0.5 flex items-baseline justify-between gap-1">
                    <span className="text-sm font-semibold font-mono text-[#E8EDF3] tabular-nums">
                      {formatNumber(roadState.volumeVph)}
                    </span>
                    <span className="text-[10px] text-[#6B7E91]">veh/h</span>
                  </div>
                  {!isBaselineView && roadState.volumeDeltaPct !== 0 && (
                    <div
                      className={clsx(
                        'text-[10px] font-mono mt-0.5 tabular-nums',
                        roadState.volumeDeltaPct > 0 ? 'text-[#F59E0B]' : 'text-[#22C55E]'
                      )}
                    >
                      {formatDelta(roadState.volumeDeltaPct)} vs base
                    </div>
                  )}
                </div>

                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Average Speed</div>
                  <div className="mt-0.5 flex items-baseline justify-between gap-1">
                    <span className="text-sm font-semibold font-mono text-[#E8EDF3] tabular-nums">
                      {roadState.avgSpeedKmh.toFixed(1)}
                    </span>
                    <span className="text-[10px] text-[#6B7E91]">km/h</span>
                  </div>
                  {!isBaselineView && roadState.speedDeltaPct !== 0 && (
                    <div
                      className={clsx(
                        'text-[10px] font-mono mt-0.5 tabular-nums',
                        roadState.speedDeltaPct >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'
                      )}
                    >
                      {formatDelta(roadState.speedDeltaPct)} vs base
                    </div>
                  )}
                </div>

                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Speed Limit</div>
                  <div className="mt-0.5 flex items-baseline justify-between">
                    <span className="text-xs font-semibold font-mono text-[#E8EDF3] tabular-nums">
                      {roadState.effectiveSpeedLimitKmh} km/h
                    </span>
                    <span className="text-[10px] text-[#6B7E91] font-mono">
                      {(selectedRoad.lengthMeters / 1000).toFixed(2)} km
                    </span>
                  </div>
                </div>

                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Transit / Bus</div>
                  <div className="mt-0.5 flex items-baseline justify-between">
                    <span className="text-xs font-semibold font-mono text-[#A78BFA] tabular-nums">
                      {selectedRoad.hasBusRoute
                        ? `${roadState.busSpeedKmh.toFixed(1)} km/h`
                        : 'No Route'}
                    </span>
                    {roadState.hasDedicatedBusLane && (
                      <span className="text-[9px] font-mono text-[#A78BFA] bg-[#A78BFA]/15 px-1 rounded">
                        BRT
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : selectedIntersection ? (
            <div className="p-3 rounded bg-[#151E28] border border-[#263342] space-y-3">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[13px] font-semibold text-[#E8EDF3]">
                    {selectedIntersection.name}
                  </h3>
                  <Badge
                    tone={selectedIntersection.signalTiming.transitSignalPriority ? 'bus' : 'success'}
                    dot
                  >
                    {selectedIntersection.signalTiming.transitSignalPriority ? 'TSP Signal' : 'Signalized'}
                  </Badge>
                </div>
                <div className="text-[11px] text-[#8A9AAA] mt-1">
                  {selectedIntersection.connectedRoadIds.length} intersecting corridors
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Signal Cycle</div>
                  <div className="text-sm font-semibold font-mono text-[#E8EDF3] tabular-nums mt-0.5">
                    {selectedIntersection.signalTiming.cycleLengthSec}s
                  </div>
                </div>
                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Green Split</div>
                  <div className="text-sm font-semibold font-mono text-[#22C55E] tabular-nums mt-0.5">
                    {selectedIntersection.signalTiming.greenSplitPercent}%
                  </div>
                </div>
                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Avg Delay</div>
                  <div className="text-sm font-semibold font-mono text-[#F59E0B] tabular-nums mt-0.5">
                    {selectedIntersection.avgDelaySec}s / veh
                  </div>
                </div>
                <div className="p-2 rounded bg-[#0E141C] border border-[#263342]/80">
                  <div className="text-[10px] text-[#6B7E91]">Pedestrians</div>
                  <div className="text-sm font-semibold font-mono text-[#E8EDF3] tabular-nums mt-0.5">
                    {formatNumber(selectedIntersection.pedestrianVolumePph)}/h
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded bg-[#0E141C] border border-dashed border-[#263342] text-center">
              <Navigation className="w-5 h-5 text-[#5C6E80] mx-auto mb-1.5" />
              <p className="text-xs text-[#8A9AAA]">
                Click any road or signalized intersection on the map to inspect telemetry.
              </p>
            </div>
          )}
        </section>

        {/* Add Modification Action Grid */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA]">
              Add Modification
            </span>
            {activeModForm && (
              <button
                type="button"
                onClick={() => setActiveModForm(null)}
                className="text-[11px] text-[#8A9AAA] hover:text-[#E8EDF3] inline-flex items-center gap-0.5 cursor-pointer"
              >
                <X className="w-3 h-3" /> Close
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                {
                  type: 'bus_lane' as ModificationType,
                  label: 'Add Bus Lane',
                  icon: Bus,
                  accent: 'text-[#A78BFA]',
                  activeBorder: 'border-[#A78BFA] bg-[#A78BFA]/12',
                },
                {
                  type: 'road_closure' as ModificationType,
                  label: 'Close Road',
                  icon: Ban,
                  accent: 'text-[#EF4444]',
                  activeBorder: 'border-[#EF4444] bg-[#EF4444]/12',
                },
                {
                  type: 'signal_timing' as ModificationType,
                  label: 'Signal Timing',
                  icon: TrafficCone,
                  accent: 'text-[#22C55E]',
                  activeBorder: 'border-[#22C55E] bg-[#22C55E]/12',
                },
                {
                  type: 'speed_limit' as ModificationType,
                  label: 'Speed Limit',
                  icon: Gauge,
                  accent: 'text-[#F59E0B]',
                  activeBorder: 'border-[#F59E0B] bg-[#F59E0B]/12',
                },
              ] as const
            ).map((btn) => {
              const Icon = btn.icon;
              const isOpen = activeModForm === btn.type;
              return (
                <button
                  key={btn.type}
                  type="button"
                  onClick={() => setActiveModForm(isOpen ? null : btn.type)}
                  className={clsx(
                    'flex items-center gap-2 px-2.5 py-2 rounded border text-left transition-colors cursor-pointer',
                    isOpen
                      ? btn.activeBorder
                      : 'bg-[#151E28] border-[#263342] hover:border-[#36495E]'
                  )}
                >
                  <Icon className={clsx('w-3.5 h-3.5 shrink-0', btn.accent)} />
                  <span className="text-[11px] font-medium text-[#E8EDF3] truncate">
                    {btn.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Configuration Sub-Panel */}
          <AnimatePresence mode="wait">
            {activeModForm && (
              <motion.div
                key={activeModForm}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.16 }}
                className="overflow-hidden"
              >
                <div className="mt-1 p-3 rounded bg-[#0E141C] border border-[#38BDF8]/40 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#E8EDF3]">
                      {activeModForm === 'bus_lane' && 'Configure Dedicated Bus Lane'}
                      {activeModForm === 'road_closure' && 'Configure Road Closure'}
                      {activeModForm === 'signal_timing' && 'Configure Signal Controller'}
                      {activeModForm === 'speed_limit' && 'Configure Speed Limit'}
                    </span>
                  </div>

                  {activeModForm !== 'signal_timing' && (
                    <div className="text-[11px] text-[#8A9AAA] bg-[#151E28] px-2 py-1.5 rounded border border-[#263342] truncate">
                      Target:{' '}
                      <strong className="text-[#E8EDF3]">
                        {selectedRoad?.name ?? network.roads[0]?.name}
                      </strong>
                    </div>
                  )}

                  {activeModForm === 'bus_lane' && (
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="block text-[11px] text-[#8A9AAA] mb-1">
                          Direction
                        </label>
                        <div className="grid grid-cols-3 gap-1">
                          {(['inbound', 'outbound', 'bidirectional'] as const).map((dir) => (
                            <button
                              key={dir}
                              type="button"
                              onClick={() => setBusDirection(dir)}
                              className={clsx(
                                'py-1 rounded text-[11px] border capitalize cursor-pointer',
                                busDirection === dir
                                  ? 'bg-[#A78BFA]/20 border-[#A78BFA] text-[#E8EDF3]'
                                  : 'bg-[#151E28] border-[#263342] text-[#8A9AAA]'
                              )}
                            >
                              {dir}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] text-[#8A9AAA] mb-1">
                            Enforcement
                          </label>
                          <select
                            value={busEnforcement}
                            onChange={(e) =>
                              setBusEnforcement(e.target.value as 'dedicated_24h' | 'peak_only')
                            }
                            className="w-full h-8 px-2 bg-[#151E28] border border-[#263342] rounded text-[11px] text-[#E8EDF3]"
                          >
                            <option value="dedicated_24h">24h Dedicated</option>
                            <option value="peak_only">Peak Hours Only</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] text-[#8A9AAA] mb-1">
                            Lanes Converted
                          </label>
                          <select
                            value={busLanes}
                            onChange={(e) => setBusLanes(Number(e.target.value) as 1 | 2)}
                            className="w-full h-8 px-2 bg-[#151E28] border border-[#263342] rounded text-[11px] text-[#E8EDF3]"
                          >
                            <option value={1}>1 Lane</option>
                            <option value={2}>2 Lanes (Center BRT)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeModForm === 'road_closure' && (
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="block text-[11px] text-[#8A9AAA] mb-1">
                          Restriction Policy
                        </label>
                        <select
                          value={closureType}
                          onChange={(e) =>
                            setClosureType(
                              e.target.value as 'full_pedestrian' | 'emergency_only' | 'peak_hours'
                            )
                          }
                          className="w-full h-8 px-2 bg-[#151E28] border border-[#263342] rounded text-[11px] text-[#E8EDF3]"
                        >
                          <option value="full_pedestrian">Full Pedestrianization (Car-Free)</option>
                          <option value="emergency_only">Emergency & Delivery Only</option>
                          <option value="peak_hours">Peak Hours Closure (07:00–10:00, 16:00–19:00)</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-2 text-[11px] text-[#E8EDF3] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={allowTransit}
                          onChange={(e) => setAllowTransit(e.target.checked)}
                          className="accent-[#38BDF8]"
                        />
                        Allow public buses & streetcars through corridor
                      </label>
                      <div className="flex items-start gap-1.5 text-[10px] text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 rounded p-2">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          Expect ~70% of displaced private traffic to redistribute onto parallel corridors.
                        </span>
                      </div>
                    </div>
                  )}

                  {activeModForm === 'signal_timing' && (
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <label className="block text-[11px] text-[#8A9AAA] mb-1">
                          Target Intersection
                        </label>
                        <select
                          value={selectedIntersection?.id ?? signalNodeId}
                          onChange={(e) => {
                            setSignalNodeId(e.target.value);
                            selectTarget({ type: 'intersection', id: e.target.value });
                          }}
                          className="w-full h-8 px-2 bg-[#151E28] border border-[#263342] rounded text-[11px] text-[#E8EDF3]"
                        >
                          {network.intersections.map((node) => (
                            <option key={node.id} value={node.id}>
                              {node.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-[#8A9AAA]">Cycle Length</span>
                          <span className="font-mono text-[#E8EDF3]">{cycleLength} sec</span>
                        </div>
                        <input
                          type="range"
                          min={60}
                          max={130}
                          step={5}
                          value={cycleLength}
                          onChange={(e) => setCycleLength(Number(e.target.value))}
                          className="w-full gis-slider"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-[#8A9AAA]">Primary Arterial Green Split</span>
                          <span className="font-mono text-[#22C55E]">{greenSplit}%</span>
                        </div>
                        <input
                          type="range"
                          min={35}
                          max={70}
                          step={1}
                          value={greenSplit}
                          onChange={(e) => setGreenSplit(Number(e.target.value))}
                          className="w-full gis-slider"
                        />
                      </div>
                      <label className="flex items-center gap-2 text-[11px] text-[#E8EDF3] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={tspEnabled}
                          onChange={(e) => setTspEnabled(e.target.checked)}
                          className="accent-[#A78BFA]"
                        />
                        Enable Transit Signal Priority (TSP) preemption
                      </label>
                    </div>
                  )}

                  {activeModForm === 'speed_limit' && (
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-[#8A9AAA]">Posted Speed Limit</span>
                          <span className="font-mono text-[#F59E0B]">{newSpeedLimit} km/h</span>
                        </div>
                        <input
                          type="range"
                          min={20}
                          max={60}
                          step={5}
                          value={newSpeedLimit}
                          onChange={(e) => setNewSpeedLimit(Number(e.target.value))}
                          className="w-full gis-slider"
                        />
                        <div className="flex justify-between mt-1.5 gap-1">
                          {[25, 30, 40, 50].map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setNewSpeedLimit(v)}
                              className={clsx(
                                'flex-1 py-0.5 rounded text-[10px] font-mono border cursor-pointer',
                                newSpeedLimit === v
                                  ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#FBBF24]'
                                  : 'bg-[#151E28] border-[#263342] text-[#8A9AAA]'
                              )}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                      <label className="flex items-center gap-2 text-[11px] text-[#E8EDF3] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={trafficCalming}
                          onChange={(e) => setTrafficCalming(e.target.checked)}
                          className="accent-[#F59E0B]"
                        />
                        Add physical traffic calming (curb extensions / chicanes)
                      </label>
                    </div>
                  )}

                  <Button
                    variant="primary"
                    size="xs"
                    fullWidth
                    leftIcon={<Plus className="w-3.5 h-3.5" />}
                    onClick={handleApplyModification}
                  >
                    Apply to Scenario
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Active Modifications List */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA] inline-flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-[#38BDF8]" />
              Scenario Changes ({modifications.length})
            </span>
            {modifications.length > 0 && (
              <button
                type="button"
                onClick={clearModifications}
                className="text-[10px] text-[#8A9AAA] hover:text-[#EF4444] transition-colors cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          {modifications.length === 0 ? (
            <div className="p-3 rounded bg-[#0E141C] border border-dashed border-[#263342] text-center text-[11px] text-[#6B7E91]">
              No modifications yet. Select a road above and add a bus lane, closure, signal change, or speed limit.
            </div>
          ) : (
            <div className="space-y-2">
              {modifications.map((mod) => (
                <ModificationCard
                  key={mod.id}
                  modification={mod}
                  onToggle={toggleModification}
                  onRemove={removeModification}
                  onFocusTarget={selectTarget}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
