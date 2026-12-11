import React from 'react';
import type { VehicleComposition } from '../../types/traffic';
import { formatNumber } from '../../utils/formatters';

interface VehicleMixBarProps {
  composition: VehicleComposition;
  compact?: boolean;
}

const SEGMENTS: {
  key: keyof Pick<
    VehicleComposition,
    'twoWheelerPct' | 'carPct' | 'autoRickshawPct' | 'busPct' | 'truckPct'
  >;
  label: string;
  color: string;
}[] = [
  { key: 'twoWheelerPct', label: 'Two-wheelers', color: '#38BDF8' },
  { key: 'carPct', label: 'Cars', color: '#64748B' },
  { key: 'autoRickshawPct', label: 'Auto-rickshaws', color: '#F59E0B' },
  { key: 'busPct', label: 'City buses', color: '#A78BFA' },
  { key: 'truckPct', label: 'Trucks / LCV', color: '#94A3B8' },
];

export const VehicleMixBar: React.FC<VehicleMixBarProps> = ({
  composition,
  compact = false,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[#91A0AF]">Indian vehicle composition</span>
        <span className="font-mono text-[10px] text-[#738496]">IRC-106 MIX</span>
      </div>

      {/* Stacked proportion bar */}
      <div className="h-2 w-full rounded-[3px] overflow-hidden flex bg-[#0B1016] gap-[1px]">
        {SEGMENTS.map((seg) => (
          <div
            key={seg.key}
            style={{
              width: `${composition[seg.key]}%`,
              backgroundColor: seg.color,
            }}
            title={`${seg.label}: ${composition[seg.key]}%`}
          />
        ))}
      </div>

      {/* Legend grid */}
      <div className={compact ? 'grid grid-cols-2 gap-x-3 gap-y-1' : 'grid grid-cols-2 sm:grid-cols-3 gap-2'}>
        {SEGMENTS.map((seg) => (
          <div
            key={seg.key}
            className="flex items-center justify-between text-[11px] gap-1"
          >
            <span className="flex items-center gap-1.5 text-[#91A0AF] truncate">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="truncate">{seg.label}</span>
            </span>
            <span className="font-mono text-[#E7EDF4] tabular-nums">
              {composition[seg.key]}%
            </span>
          </div>
        ))}
      </div>

      {/* Active non-motorised users */}
      <div className="pt-2 border-t border-[#253341]/70 flex items-center justify-between text-[11px] text-[#91A0AF]">
        <span>
          Pedestrians:{' '}
          <strong className="font-mono text-[#E7EDF4] font-medium tabular-nums">
            {formatNumber(composition.pedestrianPph)}/h
          </strong>
        </span>
        <span>
          Cyclists:{' '}
          <strong className="font-mono text-[#E7EDF4] font-medium tabular-nums">
            {formatNumber(composition.cyclistPph)}/h
          </strong>
        </span>
      </div>
    </div>
  );
};
