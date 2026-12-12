import React from 'react';

const CONGESTION_SCALE = [
  { label: 'Free flow', range: '< 45%', colorClass: 'bg-flow-free' },
  { label: 'Moderate', range: '45–72%', colorClass: 'bg-flow-moderate' },
  { label: 'Congested', range: '> 72%', colorClass: 'bg-flow-congested' },
];

export const MapLegend: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className="space-y-2">
      <div className="text-xs font-medium text-text-primary">Legend</div>

      <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-2">
        <div className="h-1.5 w-full rounded-control overflow-hidden flex">
          <div className="flex-1 bg-flow-free" />
          <div className="flex-1 bg-flow-moderate" />
          <div className="flex-1 bg-flow-congested" />
        </div>
        <div className="space-y-1 pt-0.5">
          {CONGESTION_SCALE.map((item) => (
            <div key={item.label} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-text-primary">
                <span className={`w-2.5 h-1 rounded-control inline-block ${item.colorClass}`} />
                {item.label}
              </span>
              <span className="text-text-muted tabular-nums">{item.range}</span>
            </div>
          ))}
        </div>
      </div>

      {!compact && (
        <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-text-primary">
            <span className="w-3.5 h-0.5 bg-accent inline-block" />
            Transit / Metro Corridor
          </div>
          <div className="flex items-center gap-2 text-text-primary">
            <span className="w-3.5 h-0.5 border-t-2 border-dashed border-flow-congested inline-block" />
            Restricted Zone
          </div>
          <div className="flex items-center gap-2 text-text-primary">
            <span className="w-2 h-2 rounded-full bg-flow-free inline-block ml-0.5" />
            Signalised Junction
          </div>
        </div>
      )}
    </div>
  );
};
