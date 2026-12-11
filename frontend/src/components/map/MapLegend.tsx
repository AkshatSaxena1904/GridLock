import React from 'react';

const CONGESTION_SCALE = [
  { label: 'Free flow', range: '< 45% V/C', color: '#22C55E' },
  { label: 'Moderate', range: '45 – 72%', color: '#F59E0B' },
  { label: 'Heavy / Gridlock', range: '> 72% V/C', color: '#EF4444' },
];

export const MapLegend: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className="space-y-2.5">
      <div className="text-[12px] font-medium text-[#E7EDF4]">Legend</div>

      <div className="p-2.5 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 space-y-2">
        <div className="text-[11px] text-[#91A0AF]">Congestion (PCU V/C)</div>
        <div className="h-1.5 w-full rounded-sm overflow-hidden flex">
          <div className="flex-1 bg-[#22C55E]" />
          <div className="flex-1 bg-[#F59E0B]" />
          <div className="flex-1 bg-[#EF4444]" />
        </div>
        <div className="space-y-1 pt-0.5">
          {CONGESTION_SCALE.map((item) => (
            <div key={item.label} className="flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-2 text-[#E7EDF4]">
                <span
                  className="w-2.5 h-1 rounded-xs inline-block"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
              <span className="font-mono text-[10px] text-[#738496]">{item.range}</span>
            </div>
          ))}
        </div>
      </div>

      {!compact && (
        <div className="p-2.5 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E7EDF4]">
              <span className="w-3.5 h-0.5 bg-[#A78BFA] inline-block" />
              Bus & Feeder Corridor
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E7EDF4]">
              <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#38BDF8] inline-block" />
              Metro Rail Alignment
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E7EDF4]">
              <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#EF4444] inline-block" />
              Restricted / Pedestrian Zone
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E7EDF4]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] inline-block ml-0.5" />
              Signalised Junction
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
