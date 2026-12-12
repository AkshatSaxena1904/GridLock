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
  bus_lane: { icon: Bus, color: 'text-accent', bg: 'bg-accent/12 border-border-strong' },
  road_closure: { icon: Ban, color: 'text-flow-congested', bg: 'bg-flow-congested/12 border-flow-congested/30' },
  signal_timing: { icon: TrafficCone, color: 'text-flow-free', bg: 'bg-flow-free/12 border-flow-free/30' },
  speed_limit: { icon: Gauge, color: 'text-flow-moderate', bg: 'bg-flow-moderate/12 border-flow-moderate/30' },
  footpath_improvement: { icon: Footprints, color: 'text-accent', bg: 'bg-accent/12 border-border-strong' },
  junction_redesign: { icon: GitFork, color: 'text-accent', bg: 'bg-accent/12 border-border-strong' },
  road_widening: { icon: Gauge, color: 'text-accent', bg: 'bg-accent/12 border-border-strong' },
  one_way_conversion: { icon: GitFork, color: 'text-flow-moderate', bg: 'bg-flow-moderate/12 border-flow-moderate/30' },
  parking_restriction: { icon: Ban, color: 'text-flow-moderate', bg: 'bg-flow-moderate/12 border-flow-moderate/30' },
  two_wheeler_auto_bay: { icon: Bus, color: 'text-flow-free', bg: 'bg-flow-free/12 border-flow-free/30' },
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
        'p-card rounded-control border transition-colors',
        intervention.enabled
          ? 'bg-bg-surface/80 border-border-subtle'
          : 'bg-bg-main/60 border-border-subtle opacity-60'
      )}
    >
      <div className="flex items-start justify-between gap-gap">
        <div className="flex items-start gap-gap min-w-0">
          <div className={clsx('p-1.5 rounded-control border shrink-0 mt-0.5', meta.bg)}>
            <Icon className={clsx('w-3.5 h-3.5', meta.color)} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-text-primary truncate">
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
              className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-accent hover:underline truncate max-w-full cursor-pointer"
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
              'p-1 rounded-control transition-colors cursor-pointer',
              intervention.enabled
                ? 'text-flow-free hover:bg-flow-free/15'
                : 'text-text-muted hover:text-text-primary hover:bg-bg-elevated'
            )}
          >
            <Power className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(intervention.id)}
            title="Remove intervention"
            className="p-1 rounded-control text-text-secondary hover:text-flow-congested hover:bg-flow-congested/15 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-border-subtle flex items-center justify-between gap-gap text-[11px] text-text-secondary">
        <span className="truncate">{intervention.summary}</span>
        <span className="text-[11px] text-text-muted shrink-0 tabular-nums">
          {formatInrLakhs(intervention.estimatedCostInrLakhs)}
        </span>
      </div>
    </div>
  );
};
