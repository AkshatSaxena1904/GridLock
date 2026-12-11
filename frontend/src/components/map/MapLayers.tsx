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
        <span className="text-[12px] font-medium text-[#E7EDF4]">Map layers</span>
        <span className="text-[11px] font-mono text-[#738496]">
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
                'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[5px] border text-left transition-colors cursor-pointer group',
                layer.visible
                  ? 'bg-[#121B25] border-[#253341]/90 hover:border-[#34475B]'
                  : 'bg-[#0B1016] border-transparent opacity-60 hover:opacity-90'
              )}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: layer.visible ? layer.color : '#475569' }}
              />
              <Icon
                className={clsx(
                  'w-3.5 h-3.5 shrink-0',
                  layer.visible ? 'text-[#E7EDF4]' : 'text-[#5F7184]'
                )}
              />
              <div className="min-w-0 flex-1">
                <div
                  className={clsx(
                    'text-[12px] font-medium truncate',
                    layer.visible ? 'text-[#E7EDF4]' : 'text-[#91A0AF]'
                  )}
                >
                  {layer.label}
                </div>
              </div>
              <span className="shrink-0 text-[#738496] group-hover:text-[#E7EDF4]">
                {layer.visible ? (
                  <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-[#5F7184]" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
