import React from 'react';
import {
  Bus,
  Ban,
  TrafficCone,
  Gauge,
  Trash2,
  Power,
  Crosshair,
} from 'lucide-react';
import { clsx } from 'clsx';
import type { ModificationType, ScenarioModification } from '../../types/simulation';

interface ModificationCardProps {
  modification: ScenarioModification;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onFocusTarget: (target: { type: 'road' | 'intersection'; id: string }) => void;
}

const MOD_META: Record<
  ModificationType,
  { icon: React.ComponentType<{ className?: string }>; color: string; bg: string; tag: string }
> = {
  bus_lane: {
    icon: Bus,
    color: 'text-[#A78BFA]',
    bg: 'bg-[#A78BFA]/12 border-[#A78BFA]/30',
    tag: 'BUS LANE',
  },
  road_closure: {
    icon: Ban,
    color: 'text-[#EF4444]',
    bg: 'bg-[#EF4444]/12 border-[#EF4444]/30',
    tag: 'CLOSURE',
  },
  signal_timing: {
    icon: TrafficCone,
    color: 'text-[#22C55E]',
    bg: 'bg-[#22C55E]/12 border-[#22C55E]/30',
    tag: 'SIGNAL',
  },
  speed_limit: {
    icon: Gauge,
    color: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/12 border-[#F59E0B]/30',
    tag: 'SPEED',
  },
};

export const ModificationCard: React.FC<ModificationCardProps> = ({
  modification,
  onToggle,
  onRemove,
  onFocusTarget,
}) => {
  const meta = MOD_META[modification.type];
  const Icon = meta.icon;

  return (
    <div
      className={clsx(
        'p-2.5 rounded border transition-colors',
        modification.enabled
          ? 'bg-[#151E28] border-[#263342]'
          : 'bg-[#0E141C] border-[#1D2835] opacity-60'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <div className={clsx('p-1.5 rounded border shrink-0 mt-0.5', meta.bg)}>
            <Icon className={clsx('w-3.5 h-3.5', meta.color)} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[#E8EDF3] truncate">
                {modification.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                onFocusTarget({
                  type: modification.targetType,
                  id: modification.targetId,
                })
              }
              className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#38BDF8] hover:underline truncate max-w-full cursor-pointer"
              title="Select on map"
            >
              <Crosshair className="w-3 h-3 shrink-0" />
              <span className="truncate">{modification.targetName}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggle(modification.id)}
            title={modification.enabled ? 'Disable modification' : 'Enable modification'}
            className={clsx(
              'p-1 rounded transition-colors cursor-pointer',
              modification.enabled
                ? 'text-[#22C55E] hover:bg-[#22C55E]/15'
                : 'text-[#5C6E80] hover:text-[#E8EDF3] hover:bg-[#1B2633]'
            )}
          >
            <Power className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(modification.id)}
            title="Remove modification"
            className="p-1 rounded text-[#8A9AAA] hover:text-[#EF4444] hover:bg-[#EF4444]/15 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-[#263342]/70 flex items-center justify-between gap-2 text-[11px] text-[#8A9AAA]">
        <span className="truncate">{modification.summary}</span>
        <span className="font-mono text-[9px] text-[#6B7E91] shrink-0">
          {meta.tag}
        </span>
      </div>
    </div>
  );
};
