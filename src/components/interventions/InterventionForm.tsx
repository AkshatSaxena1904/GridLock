import React, { useState, useEffect } from 'react';
import {
  Bus,
  Ban,
  TrafficCone,
  Gauge,
  Footprints,
  GitFork,
  Plus,
  X,
  AlertTriangle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { clsx } from 'clsx';
import type { CityNetwork, InterventionType } from '../../types/simulation';
import type { SelectedTarget } from '../../store/useProjectStore';
import { useProjectStore } from '../../store/useProjectStore';
import { formatInrLakhs } from '../../utils/formatters';
import { Button } from '../common/Button';

interface InterventionFormProps {
  network: CityNetwork;
  selectedTarget: SelectedTarget | null;
}

type SupportedFormType =
  | 'bus_lane'
  | 'signal_timing'
  | 'footpath_improvement'
  | 'road_closure'
  | 'junction_redesign'
  | 'speed_limit';

const INTERVENTION_OPTIONS: {
  type: SupportedFormType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  activeBorder: string;
  defaultCostLakhs: number;
}[] = [
  {
    type: 'bus_lane',
    label: 'Bus Lane',
    icon: Bus,
    accent: 'text-[#A78BFA]',
    activeBorder: 'border-[#A78BFA] bg-[#A78BFA]/12',
    defaultCostLakhs: 185,
  },
  {
    type: 'signal_timing',
    label: 'Signal & TSP',
    icon: TrafficCone,
    accent: 'text-[#22C55E]',
    activeBorder: 'border-[#22C55E] bg-[#22C55E]/12',
    defaultCostLakhs: 52,
  },
  {
    type: 'footpath_improvement',
    label: 'Footpath & Auto Bay',
    icon: Footprints,
    accent: 'text-[#38BDF8]',
    activeBorder: 'border-[#38BDF8] bg-[#38BDF8]/12',
    defaultCostLakhs: 130,
  },
  {
    type: 'road_closure',
    label: 'Pedestrian / Restrict',
    icon: Ban,
    accent: 'text-[#EF4444]',
    activeBorder: 'border-[#EF4444] bg-[#EF4444]/12',
    defaultCostLakhs: 240,
  },
  {
    type: 'junction_redesign',
    label: 'Junction Redesign',
    icon: GitFork,
    accent: 'text-[#38BDF8]',
    activeBorder: 'border-[#38BDF8] bg-[#38BDF8]/12',
    defaultCostLakhs: 195,
  },
  {
    type: 'speed_limit',
    label: 'Speed & Parking',
    icon: Gauge,
    accent: 'text-[#F59E0B]',
    activeBorder: 'border-[#F59E0B] bg-[#F59E0B]/12',
    defaultCostLakhs: 38,
  },
];

export const InterventionForm: React.FC<InterventionFormProps> = ({
  network,
  selectedTarget,
}) => {
  const addIntervention = useProjectStore((s) => s.addIntervention);
  const selectTarget = useProjectStore((s) => s.selectTarget);

  const [activeForm, setActiveForm] = useState<SupportedFormType | null>(null);

  // Form states
  const [busDirection, setBusDirection] = useState<'inbound' | 'outbound' | 'bidirectional'>('bidirectional');
  const [busEnforcement, setBusEnforcement] = useState<'dedicated_24h' | 'peak_only'>('dedicated_24h');
  const [busLanes, setBusLanes] = useState<1 | 2>(1);

  const [closureType, setClosureType] = useState<'full_pedestrian' | 'emergency_only' | 'peak_hours'>('full_pedestrian');
  const [allowTransit, setAllowTransit] = useState(true);

  const [junctionId, setJunctionId] = useState<string>(network.intersections[0]?.id ?? '');
  const [cycleLength, setCycleLength] = useState(95);
  const [greenSplit, setGreenSplit] = useState(55);
  const [tspEnabled, setTspEnabled] = useState(true);

  const [designType, setDesignType] = useState<'channelised_left' | 'protected_pedestrian' | 'bus_queue_jump'>('channelised_left');
  const [signalSync, setSignalSync] = useState(true);

  const [footpathWidth, setFootpathWidth] = useState(2.5);
  const [raisedCrossings, setRaisedCrossings] = useState(true);
  const [autoBay, setAutoBay] = useState(true);

  const [newSpeedLimit, setNewSpeedLimit] = useState(30);
  const [trafficCalming, setTrafficCalming] = useState(true);
  const [noParking, setNoParking] = useState(true);

  const selectedRoad =
    selectedTarget?.type === 'road'
      ? network.roads.find((r) => r.id === selectedTarget.id)
      : undefined;
  const selectedIntersection =
    selectedTarget?.type === 'intersection'
      ? network.intersections.find((i) => i.id === selectedTarget.id)
      : undefined;

  useEffect(() => {
    if (selectedIntersection) {
      setJunctionId(selectedIntersection.id);
      setCycleLength(selectedIntersection.signalTiming.cycleLengthSec);
      setGreenSplit(selectedIntersection.signalTiming.greenSplitPercent);
      setTspEnabled(selectedIntersection.signalTiming.transitSignalPriority);
    } else if (selectedRoad) {
      setNewSpeedLimit(Math.max(25, selectedRoad.speedLimitKmh - 10));
      const connected = network.intersections.find((i) =>
        i.connectedRoadIds.includes(selectedRoad.id)
      );
      if (connected) setJunctionId(connected.id);
    }
  }, [selectedRoad, selectedIntersection, network.intersections]);

  const isJunctionForm =
    activeForm === 'signal_timing' || activeForm === 'junction_redesign';

  const handleApply = () => {
    if (!activeForm) return;
    const meta = INTERVENTION_OPTIONS.find((o) => o.type === activeForm);
    const costLakhs = meta?.defaultCostLakhs ?? 60;

    if (isJunctionForm) {
      const targetNode =
        selectedIntersection ??
        network.intersections.find((i) => i.id === junctionId) ??
        network.intersections[0];
      if (!targetNode) return;

      if (activeForm === 'signal_timing') {
        addIntervention({
          targetType: 'intersection',
          targetId: targetNode.id,
          targetName: targetNode.name,
          type: 'signal_timing',
          label: tspEnabled ? 'Bus Priority Signal Retiming' : 'Signal Phase Retiming',
          summary: `${cycleLength}s cycle · ${greenSplit}% split${tspEnabled ? ' · Bus Priority' : ''}`,
          enabled: true,
          estimatedCostInrLakhs: costLakhs,
          config: {
            type: 'signal_timing',
            params: {
              cycleLengthSec: cycleLength,
              greenSplitPercent: greenSplit,
              transitSignalPriority: tspEnabled,
            },
          },
        });
      } else {
        const designLabels = {
          channelised_left: 'Channelised Free-Left Redesign',
          protected_pedestrian: 'Protected Pedestrian Crossing',
          bus_queue_jump: 'Bus Queue-Jump Junction',
        };
        addIntervention({
          targetType: 'intersection',
          targetId: targetNode.id,
          targetName: targetNode.name,
          type: 'junction_redesign',
          label: designLabels[designType],
          summary: `${designLabels[designType]}${signalSync ? ' · Synced signals' : ''}`,
          enabled: true,
          estimatedCostInrLakhs: costLakhs,
          config: {
            type: 'junction_redesign',
            params: {
              designType,
              signalSynchronisation: signalSync,
            },
          },
        });
      }
      setActiveForm(null);
      return;
    }

    const targetRoad = selectedRoad ?? network.roads[0];
    if (!targetRoad) return;

    if (activeForm === 'bus_lane') {
      addIntervention({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'bus_lane',
        label: busEnforcement === 'dedicated_24h' ? '24h Dedicated Bus Lane' : 'Peak-Hour Bus Lane',
        summary: `${busLanes} lane · ${busDirection} · ${busEnforcement === 'dedicated_24h' ? '24h' : 'Peak IST'}`,
        enabled: true,
        estimatedCostInrLakhs: costLakhs,
        config: {
          type: 'bus_lane',
          params: {
            direction: busDirection,
            enforcement: busEnforcement,
            lanesConverted: busLanes,
          },
        },
      });
    } else if (activeForm === 'footpath_improvement') {
      addIntervention({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'footpath_improvement',
        label: `${footpathWidth.toFixed(1)}m Footpath & Kerb Upgrade`,
        summary: `${footpathWidth.toFixed(1)}m footpath${raisedCrossings ? ' · Raised crossings' : ''}${autoBay ? ' · Auto bay' : ''}`,
        enabled: true,
        estimatedCostInrLakhs: costLakhs,
        config: {
          type: 'footpath_improvement',
          params: {
            targetWidthM: footpathWidth,
            raisedCrossings,
            autoRickshawBay: autoBay,
          },
        },
      });
    } else if (activeForm === 'road_closure') {
      const labels = {
        full_pedestrian: 'Pedestrian-Only Street',
        emergency_only: 'Emergency & Service Only',
        peak_hours: 'Peak Vehicle Access Restriction',
      };
      addIntervention({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'road_closure',
        label: labels[closureType],
        summary: `${labels[closureType]}${allowTransit ? ' · Buses permitted' : ''}`,
        enabled: true,
        estimatedCostInrLakhs: costLakhs,
        config: {
          type: 'road_closure',
          params: {
            closureType,
            allowTransit,
            detourCorridorNote: 'Diverts private traffic onto parallel corridors',
          },
        },
      });
    } else if (activeForm === 'speed_limit') {
      addIntervention({
        targetType: 'road',
        targetId: targetRoad.id,
        targetName: targetRoad.name,
        type: 'speed_limit' as InterventionType,
        label: noParking
          ? `${newSpeedLimit} km/h Calm & No-Parking Zone`
          : `${newSpeedLimit} km/h Speed Limit`,
        summary: `${newSpeedLimit} km/h${trafficCalming ? ' · Calming' : ''}${noParking ? ' · No-parking' : ''}`,
        enabled: true,
        estimatedCostInrLakhs: costLakhs,
        config: {
          type: 'speed_limit',
          params: {
            newSpeedLimitKmh: newSpeedLimit,
            trafficCalming,
            noParkingEnforcement: noParking,
          },
        },
      });
    }

    setActiveForm(null);
  };

  const activeMeta = INTERVENTION_OPTIONS.find((o) => o.type === activeForm);

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-medium text-[#E7EDF4]">Add intervention</span>
        {activeForm && (
          <button
            type="button"
            onClick={() => setActiveForm(null)}
            className="text-[11px] text-[#91A0AF] hover:text-[#E7EDF4] inline-flex items-center gap-0.5 cursor-pointer"
          >
            <X className="w-3 h-3" /> Close
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {INTERVENTION_OPTIONS.map((btn) => {
          const Icon = btn.icon;
          const isOpen = activeForm === btn.type;
          return (
            <button
              key={btn.type}
              type="button"
              onClick={() => setActiveForm(isOpen ? null : btn.type)}
              className={clsx(
                'flex items-center gap-2 px-2.5 py-2 rounded-[5px] border text-left transition-colors cursor-pointer',
                isOpen
                  ? btn.activeBorder
                  : 'bg-[#121B25] border-[#253341] hover:border-[#34475B]'
              )}
            >
              <Icon className={clsx('w-3.5 h-3.5 shrink-0', btn.accent)} />
              <span className="text-[11px] font-medium text-[#E7EDF4] truncate">
                {btn.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeForm && activeMeta && (
          <motion.div
            key={activeForm}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden"
          >
            <div className="mt-1 p-3 rounded-[6px] bg-[#0B1016] border border-[#38BDF8]/40 space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#E7EDF4]">{activeMeta.label}</span>
                <span className="font-mono text-[10px] text-[#91A0AF]">
                  Est. {formatInrLakhs(activeMeta.defaultCostLakhs)}
                </span>
              </div>

              {!isJunctionForm && (
                <div className="text-[11px] text-[#91A0AF] bg-[#121B25] px-2 py-1.5 rounded-[5px] border border-[#253341] truncate">
                  Corridor:{' '}
                  <strong className="text-[#E7EDF4]">
                    {selectedRoad?.name ?? network.roads[0]?.name}
                  </strong>
                </div>
              )}

              {activeForm === 'bus_lane' && (
                <div className="space-y-2.5 text-xs">
                  <div className="grid grid-cols-3 gap-1">
                    {(['inbound', 'outbound', 'bidirectional'] as const).map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => setBusDirection(dir)}
                        className={clsx(
                          'py-1 rounded text-[11px] border capitalize cursor-pointer',
                          busDirection === dir
                            ? 'bg-[#A78BFA]/20 border-[#A78BFA] text-[#E7EDF4]'
                            : 'bg-[#121B25] border-[#253341] text-[#91A0AF]'
                        )}
                      >
                        {dir}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={busEnforcement}
                      onChange={(e) =>
                        setBusEnforcement(e.target.value as 'dedicated_24h' | 'peak_only')
                      }
                      className="h-8 px-2 bg-[#121B25] border border-[#253341] rounded text-[11px] text-[#E7EDF4]"
                    >
                      <option value="dedicated_24h">24h Dedicated</option>
                      <option value="peak_only">Peak Hours (IST)</option>
                    </select>
                    <select
                      value={busLanes}
                      onChange={(e) => setBusLanes(Number(e.target.value) as 1 | 2)}
                      className="h-8 px-2 bg-[#121B25] border border-[#253341] rounded text-[11px] text-[#E7EDF4]"
                    >
                      <option value={1}>1 Lane Converted</option>
                      <option value={2}>2 Lanes (Center BRT)</option>
                    </select>
                  </div>
                </div>
              )}

              {activeForm === 'footpath_improvement' && (
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#91A0AF]">Target Footpath Width</span>
                      <span className="font-mono text-[#38BDF8]">{footpathWidth.toFixed(1)} m</span>
                    </div>
                    <input
                      type="range"
                      min={1.8}
                      max={3.5}
                      step={0.1}
                      value={footpathWidth}
                      onChange={(e) => setFootpathWidth(Number(e.target.value))}
                      className="w-full gis-slider"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={raisedCrossings}
                      onChange={(e) => setRaisedCrossings(e.target.checked)}
                      className="accent-[#38BDF8]"
                    />
                    Add raised tabletop pedestrian crossings
                  </label>
                  <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoBay}
                      onChange={(e) => setAutoBay(e.target.checked)}
                      className="accent-[#38BDF8]"
                    />
                    Carve dedicated auto-rickshaw &amp; metro feeder bay
                  </label>
                </div>
              )}

              {activeForm === 'road_closure' && (
                <div className="space-y-2.5 text-xs">
                  <select
                    value={closureType}
                    onChange={(e) =>
                      setClosureType(
                        e.target.value as 'full_pedestrian' | 'emergency_only' | 'peak_hours'
                      )
                    }
                    className="w-full h-8 px-2 bg-[#121B25] border border-[#253341] rounded text-[11px] text-[#E7EDF4]"
                  >
                    <option value="full_pedestrian">Pedestrian-Only Street</option>
                    <option value="emergency_only">Emergency &amp; Freight Window Only</option>
                    <option value="peak_hours">Peak Hours Restriction (IST)</option>
                  </select>
                  <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowTransit}
                      onChange={(e) => setAllowTransit(e.target.checked)}
                      className="accent-[#38BDF8]"
                    />
                    Permit city buses &amp; electric feeders
                  </label>
                  <div className="flex items-start gap-1.5 text-[10px] text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 rounded p-2">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>~72% of displaced private vehicles &amp; 2Ws redistribute to adjacent streets.</span>
                  </div>
                </div>
              )}

              {isJunctionForm && (
                <div className="space-y-2.5 text-xs">
                  <select
                    value={selectedIntersection?.id ?? junctionId}
                    onChange={(e) => {
                      setJunctionId(e.target.value);
                      selectTarget({ type: 'intersection', id: e.target.value });
                    }}
                    className="w-full h-8 px-2 bg-[#121B25] border border-[#253341] rounded text-[11px] text-[#E7EDF4]"
                  >
                    {network.intersections.map((node) => (
                      <option key={node.id} value={node.id}>
                        {node.name}
                      </option>
                    ))}
                  </select>

                  {activeForm === 'signal_timing' ? (
                    <>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-[#91A0AF]">Cycle Length</span>
                          <span className="font-mono text-[#E7EDF4]">{cycleLength} s</span>
                        </div>
                        <input
                          type="range"
                          min={60}
                          max={135}
                          step={5}
                          value={cycleLength}
                          onChange={(e) => setCycleLength(Number(e.target.value))}
                          className="w-full gis-slider"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-[#91A0AF]">Arterial Green Split</span>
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
                      <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={tspEnabled}
                          onChange={(e) => setTspEnabled(e.target.checked)}
                          className="accent-[#A78BFA]"
                        />
                        Enable Bus Signal Priority (TSP)
                      </label>
                    </>
                  ) : (
                    <>
                      <select
                        value={designType}
                        onChange={(e) =>
                          setDesignType(
                            e.target.value as
                              | 'channelised_left'
                              | 'protected_pedestrian'
                              | 'bus_queue_jump'
                          )
                        }
                        className="w-full h-8 px-2 bg-[#121B25] border border-[#253341] rounded text-[11px] text-[#E7EDF4]"
                      >
                        <option value="channelised_left">Channelised Free-Left Turn Islands</option>
                        <option value="protected_pedestrian">All-Walk Protected Pedestrian Phase</option>
                        <option value="bus_queue_jump">Bus Queue-Jump Pre-Signal Bay</option>
                      </select>
                      <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={signalSync}
                          onChange={(e) => setSignalSync(e.target.checked)}
                          className="accent-[#38BDF8]"
                        />
                        Synchronise adjacent corridor signals
                      </label>
                    </>
                  )}
                </div>
              )}

              {activeForm === 'speed_limit' && (
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#91A0AF]">Posted Speed Limit</span>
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
                  </div>
                  <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={trafficCalming}
                      onChange={(e) => setTrafficCalming(e.target.checked)}
                      className="accent-[#F59E0B]"
                    />
                    Add physical speed calming &amp; kerb extensions
                  </label>
                  <label className="flex items-center gap-2 text-[11px] text-[#E7EDF4] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noParking}
                      onChange={(e) => setNoParking(e.target.checked)}
                      className="accent-[#38BDF8]"
                    />
                    Enforce no-parking zone to recover carriageway width
                  </label>
                </div>
              )}

              <Button
                variant="primary"
                size="xs"
                fullWidth
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={handleApply}
              >
                Apply Intervention
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
