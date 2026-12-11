import React from 'react';
import {
  Bus,
  Ban,
  TrafficCone,
  Gauge,
  Footprints,
  GitFork,
  Trash2,
  Power,
  Crosshair,
} from 'lucide-react';
import { clsx } from 'clsx';
import type { Intervention, InterventionType } from '../../types/simulation';
import { formatInrLakhs } from '../../utils/formatters';

interface InterventionCardProps {
  intervention: Intervention;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onFocusTarget: (target: { type: 'road' | 'intersection'; id: string }) => void;
}

const META: Record<
  InterventionType,
  { icon: React.ComponentType<{ className?: string }>; color: string; bg: string }
> = {
  bus_lane: { icon: Bus, color: 'text-[#A78BFA]', bg: 'bg-[#A78BFA]/12 border-[#A78BFA]/30' },
  road_closure: { icon: Ban, color: 'text-[#EF4444]', bg: 'bg-[#EF4444]/12 border-[#EF4444]/30' },
  signal_timing: { icon: TrafficCone, color: 'text-[#22C55E]', bg: 'bg-[#22C55E]/12 border-[#22C55E]/30' },
  speed_limit: { icon: Gauge, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/12 border-[#F59E0B]/30' },
  footpath_improvement: { icon: Footprints, color: 'text-[#38BDF8]', bg: 'bg-[#38BDF8]/12 border-[#38BDF8]/30' },
  junction_redesign: { icon: GitFork, color: 'text-[#38BDF8]', bg: 'bg-[#38BDF8]/12 border-[#38BDF8]/30' },
  road_widening: { icon: Gauge, color: 'text-[#38BDF8]', bg: 'bg-[#38BDF8]/12 border-[#38BDF8]/30' },
  one_way_conversion: { icon: GitFork, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/12 border-[#F59E0B]/30' },
  parking_restriction: { icon: Ban, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/12 border-[#F59E0B]/30' },
  two_wheeler_auto_bay: { icon: Bus, color: 'text-[#22C55E]', bg: 'bg-[#22C55E]/12 border-[#22C55E]/30' },
};

export const InterventionCard: React.FC<InterventionCardProps> = ({
  intervention,
  onToggle,
  onRemove,
  onFocusTarget,
}) => {
  const meta = META[intervention.type] ?? META.bus_lane;
  const Icon = meta.icon;

  return (
    <div
      className={clsx(
        'p-2.5 rounded-[5px] border transition-colors',
        intervention.enabled
          ? 'bg-[#121B25] border-[#253341]'
          : 'bg-[#0B1016] border-[#1D2835] opacity-60'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <div className={clsx('p-1.5 rounded border shrink-0 mt-0.5', meta.bg)}>
            <Icon className={clsx('w-3.5 h-3.5', meta.color)} />
          </div>
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-[#E7EDF4] truncate">
              {intervention.label}
            </div>
            <button
              type="button"
              onClick={() =>
                onFocusTarget({
                  type: intervention.targetType,
                  id: intervention.targetId,
                })
              }
              className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#38BDF8] hover:underline truncate max-w-full cursor-pointer"
              title="Select on map"
            >
              <Crosshair className="w-3 h-3 shrink-0" />
              <span className="truncate">{intervention.targetName}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggle(intervention.id)}
            title={intervention.enabled ? 'Disable intervention' : 'Enable intervention'}
            className={clsx(
              'p-1 rounded transition-colors cursor-pointer',
              intervention.enabled
                ? 'text-[#22C55E] hover:bg-[#22C55E]/15'
                : 'text-[#5F7184] hover:text-[#E7EDF4] hover:bg-[#182330]'
            )}
          >
            <Power className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(intervention.id)}
            title="Remove intervention"
            className="p-1 rounded text-[#91A0AF] hover:text-[#EF4444] hover:bg-[#EF4444]/15 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-[#253341]/70 flex items-center justify-between gap-2 text-[11px] text-[#91A0AF]">
        <span className="truncate">{intervention.summary}</span>
        <span className="font-mono text-[10px] text-[#738496] shrink-0">
          {formatInrLakhs(intervention.estimatedCostInrLakhs)}
        </span>
      </div>
    </div>
  );
};
