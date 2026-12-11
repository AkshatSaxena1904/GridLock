import React from 'react';
import {
  Eye,
  EyeOff,
  Layers,
  Route,
  Activity,
  Bus,
  TrafficCone,
  Ban,
  Wind,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useScenarioStore } from '../../store/useScenarioStore';
import type { MapLayerId } from '../../types/traffic';

const LAYER_ICONS: Record<MapLayerId, React.ComponentType<{ className?: string }>> = {
  roadNetwork: Route,
  trafficCongestion: Activity,
  flowParticles: Wind,
  busRoutes: Bus,
  trafficSignals: TrafficCone,
  roadClosures: Ban,
};

export const MapLayers: React.FC = () => {
  const layers = useScenarioStore((s) => s.layers);
  const toggleLayer = useScenarioStore((s) => s.toggleLayer);

  const visibleCount = layers.filter((l) => l.visible).length;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#8A9AAA]">
          <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>Map Layers</span>
        </div>
        <span className="text-[10px] font-mono text-[#5C6E80]">
          {visibleCount}/{layers.length} ON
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
                'w-full flex items-center gap-2.5 px-2.5 py-2 rounded border text-left transition-colors cursor-pointer group',
                layer.visible
                  ? 'bg-[#151E28] border-[#263342] hover:border-[#36495E]'
                  : 'bg-[#0E141C] border-[#1D2835] opacity-65 hover:opacity-90'
              )}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor: layer.visible ? layer.color : '#475569',
                }}
              />
              <Icon
                className={clsx(
                  'w-3.5 h-3.5 shrink-0',
                  layer.visible ? 'text-[#E8EDF3]' : 'text-[#5C6E80]'
                )}
              />
              <div className="min-w-0 flex-1">
                <div
                  className={clsx(
                    'text-xs font-medium truncate',
                    layer.visible ? 'text-[#E8EDF3]' : 'text-[#8A9AAA]'
                  )}
                >
                  {layer.label}
                </div>
                <div className="text-[10px] text-[#6B7E91] truncate">
                  {layer.description}
                </div>
              </div>
              <span className="shrink-0 text-[#8A9AAA] group-hover:text-[#E8EDF3]">
                {layer.visible ? (
                  <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-[#5C6E80]" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
