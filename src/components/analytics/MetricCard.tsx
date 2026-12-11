import React from 'react';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { clsx } from 'clsx';

interface MetricCardProps {
  label: string;
  baselineValue: string;
  modifiedValue: string;
  unit?: string;
  deltaPct: number;
  /** Whether a lower numeric value is better (e.g., travel time, congestion index) */
  lowerIsBetter?: boolean;
  icon?: React.ReactNode;
  accentColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  baselineValue,
  modifiedValue,
  unit,
  deltaPct,
  lowerIsBetter = false,
  icon,
  accentColor = '#38BDF8',
}) => {
  const isNeutral = Math.abs(deltaPct) < 0.4;
  const isPositiveOutcome = lowerIsBetter ? deltaPct < 0 : deltaPct > 0;

  return (
    <div className="p-3.5 rounded-[6px] bg-[#121B25] border border-[#253341] flex flex-col justify-between gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-[#91A0AF] truncate">{label}</span>
        {icon && (
          <span className="shrink-0" style={{ color: accentColor }}>
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-semibold font-mono text-[#E7EDF4] tabular-nums tracking-tight">
            {modifiedValue}
          </span>
          {unit && <span className="text-[11px] font-mono text-[#738496]">{unit}</span>}
        </div>

        <span
          className={clsx(
            'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-mono font-medium tabular-nums border',
            isNeutral
              ? 'bg-[#1B2633] text-[#8A9AAA] border-[#263342]'
              : isPositiveOutcome
                ? 'bg-[#22C55E]/12 text-[#4ADE80] border-[#22C55E]/30'
                : 'bg-[#EF4444]/12 text-[#F87171] border-[#EF4444]/30'
          )}
        >
          {isNeutral ? (
            <Minus className="w-3 h-3" />
          ) : deltaPct > 0 ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          {deltaPct > 0 ? '+' : ''}
          {deltaPct.toFixed(1)}%
        </span>
      </div>

      <div className="pt-2 border-t border-[#253341]/70 flex items-center justify-between text-[11px] text-[#738496]">
        <span>Baseline</span>
        <span className="font-mono text-[#91A0AF] tabular-nums">
          {baselineValue}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
    </div>
  );
};
