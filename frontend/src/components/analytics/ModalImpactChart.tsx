import React from 'react';
import { clsx } from 'clsx';
import type { ModalImpactRecord } from '../../types/traffic';

interface ModalImpactChartProps {
  records: ModalImpactRecord[];
}

export const ModalImpactChart: React.FC<ModalImpactChartProps> = ({ records }) => {
  return (
    <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
            Impact by Indian Road User Category
          </h3>
          <p className="text-[12px] text-[#91A0AF] mt-0.5">
            Speed and travel-time shifts across buses, two-wheelers, auto-rickshaws, cars, and pedestrians
          </p>
        </div>
        <span className="text-[11px] font-mono text-[#738496]">KM/H · DELTA</span>
      </div>

      <div className="divide-y divide-[#253341]/60">
        {records.map((rec) => {
          const isBetter = rec.travelTimeDeltaPct < -0.5;
          const isWorse = rec.travelTimeDeltaPct > 0.5;
          return (
            <div
              key={rec.category}
              className="py-2.5 grid grid-cols-1 md:grid-cols-[1.4fr_auto_auto_1.6fr] items-center gap-2 md:gap-4 text-xs"
            >
              <span className="font-medium text-[#E7EDF4]">{rec.mode}</span>

              <span className="font-mono text-[11px] text-[#91A0AF] tabular-nums">
                {rec.baselineSpeedKmh.toFixed(1)} →{' '}
                <strong className="text-[#E7EDF4] font-medium">
                  {rec.modifiedSpeedKmh.toFixed(1)} km/h
                </strong>
              </span>

              <span
                className={clsx(
                  'font-mono text-[11px] tabular-nums md:w-20 md:text-right',
                  isBetter
                    ? 'text-[#22C55E]'
                    : isWorse
                      ? 'text-[#EF4444]'
                      : 'text-[#91A0AF]'
                )}
              >
                {rec.travelTimeDeltaPct > 0 ? '+' : ''}
                {rec.travelTimeDeltaPct.toFixed(1)}% time
              </span>

              <span className="text-[11px] text-[#91A0AF]">{rec.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
