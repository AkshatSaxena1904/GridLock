import React from 'react';
import {
  Eye,
  EyeOff,
  Route,
  Activity,
  Bus,
  TrainFront,
  TrafficCone,
  Ban,
  Wind,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useProjectStore } from '../../store/useProjectStore';
import type { MapLayerId } from '../../types/traffic';

const LAYER_ICONS: Record<MapLayerId, React.ComponentType<{ className?: string }>> = {
  roadNetwork: Route,
  trafficCongestion: Activity,
  flowParticles: Wind,
  busRoutes: Bus,
  metroCorridors: TrainFront,
  trafficSignals: TrafficCone,
  roadClosures: Ban,
};

export const MapLayers: React.FC = () => {
  const layers = useProjectStore((s) => s.layers);
  const toggleLayer = useProjectStore((s) => s.toggleLayer);

  const visibleCount = layers.filter((l) => l.visible).length;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-text-primary">Map layers</span>
        <span className="text-xs text-text-muted tabular-nums">
          {visibleCount}/{layers.length}
        </span>
      </div>

      <div className="space-y-1">
        {layers.map((layer) => {
          const Icon = LAYER_ICONS[layer.id];
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => toggleLayer(layer.id)}
              className={clsx(
                'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-control border text-left transition-colors cursor-pointer group',
                layer.visible
                  ? 'bg-bg-surface/80 border-border-subtle hover:border-border-strong'
                  : 'bg-transparent border-transparent opacity-55 hover:opacity-90'
              )}
            >
              <Icon
                className={clsx(
                  'w-3.5 h-3.5 shrink-0',
                  layer.visible ? 'text-accent' : 'text-text-muted'
                )}
              />
              <span
                className={clsx(
                  'text-xs font-medium truncate flex-1',
                  layer.visible ? 'text-text-primary' : 'text-text-secondary'
                )}
              >
                {layer.label}
              </span>
              <span className="shrink-0 text-text-muted group-hover:text-text-primary">
                {layer.visible ? (
                  <Eye className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-text-muted" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
