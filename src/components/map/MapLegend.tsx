import React from 'react';

const CONGESTION_SCALE = [
  { label: 'Free Flow', range: '< 45% V/C', color: '#22C55E' },
  { label: 'Moderate', range: '45 – 72%', color: '#F59E0B' },
  { label: 'Heavy / Gridlock', range: '> 72% V/C', color: '#EF4444' },
];

export const MapLegend: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className="space-y-2.5">
      <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A9AAA]">
        Legend & Symbology
      </div>

      {/* Congestion gradient bar */}
      <div className="p-2.5 rounded bg-[#0E141C] border border-[#263342] space-y-2">
        <div className="text-[10px] font-medium text-[#8A9AAA]">
          Congestion Intensity (V/C Ratio)
        </div>
        <div className="h-1.5 w-full rounded-sm overflow-hidden flex">
          <div className="flex-1 bg-[#22C55E]" />
          <div className="flex-1 bg-[#F59E0B]" />
          <div className="flex-1 bg-[#EF4444]" />
        </div>
        <div className="space-y-1 pt-0.5">
          {CONGESTION_SCALE.map((item) => (
            <div key={item.label} className="flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-2 text-[#E8EDF3]">
                <span
                  className="w-2.5 h-1 rounded-xs inline-block"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
              <span className="font-mono text-[10px] text-[#6B7E91]">{item.range}</span>
            </div>
          ))}
        </div>
      </div>

      {!compact && (
        <div className="p-2.5 rounded bg-[#0E141C] border border-[#263342] space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E8EDF3]">
              <span className="w-3.5 h-0.5 bg-[#A78BFA] inline-block" />
              Dedicated Bus / Transit Lane
            </span>
            <span className="font-mono text-[10px] text-[#A78BFA]">BRT</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E8EDF3]">
              <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#EF4444] inline-block" />
              Closed / Restricted Road
            </span>
            <span className="font-mono text-[10px] text-[#EF4444]">CLOSED</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E8EDF3]">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] ring-2 ring-[#38BDF8]/30 inline-block ml-0.5" />
              Signalized Intersection
            </span>
            <span className="font-mono text-[10px] text-[#38BDF8]">NODE</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#E8EDF3]">
              <span className="w-3.5 h-1 bg-[#38BDF8] rounded-xs inline-block" />
              Selected Corridor
            </span>
            <span className="font-mono text-[10px] text-[#8A9AAA]">ACTIVE</span>
          </div>
        </div>
      )}
    </div>
  );
};
