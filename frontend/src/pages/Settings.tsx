import React from 'react';
import { useAppStore } from '../store/useAppStore';

export const Settings: React.FC = () => {
  const basemapStyle = useAppStore((s) => s.basemapStyle);
  const setBasemapStyle = useAppStore((s) => s.setBasemapStyle);

  return (
    <div className="p-panel space-y-4">
      <section className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-2.5">
        <div className="text-xs font-medium text-text-primary">Basemap Style</div>
        <div className="grid grid-cols-2 gap-gap">
          {(
            [
              { id: 'dark-osm', label: 'Dark OSM' },
              { id: 'tactical-grid', label: 'Tactical Grid' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setBasemapStyle(opt.id)}
              className={`px-3 py-2 rounded-control text-xs border transition-colors cursor-pointer ${
                basemapStyle === opt.id
                  ? 'bg-accent/14 border-accent text-accent font-medium'
                  : 'bg-bg-main/70 border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-2">
        <div className="text-xs font-medium text-text-primary">Measurement Units</div>
        <div className="flex flex-wrap gap-1.5 text-[11px] text-text-secondary">
          <span className="px-2 py-1 rounded-control bg-bg-main/70 border border-border-subtle">
            km / m / km/h
          </span>
          <span className="px-2 py-1 rounded-control bg-bg-main/70 border border-border-subtle">
            PCU/hr
          </span>
          <span className="px-2 py-1 rounded-control bg-bg-main/70 border border-border-subtle">
            INR (₹)
          </span>
        </div>
      </section>
    </div>
  );
};
