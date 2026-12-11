import React from 'react';
import { clsx } from 'clsx';

export type BadgeTone = 'neutral' | 'accent' | 'bus' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-[#1B2633] text-[#8A9AAA] border-[#263342]',
  accent: 'bg-[#38BDF8]/12 text-[#38BDF8] border-[#38BDF8]/30',
  bus: 'bg-[#A78BFA]/12 text-[#C4B5FD] border-[#A78BFA]/30',
  success: 'bg-[#22C55E]/12 text-[#4ADE80] border-[#22C55E]/30',
  warning: 'bg-[#F59E0B]/12 text-[#FBBF24] border-[#F59E0B]/30',
  danger: 'bg-[#EF4444]/12 text-[#F87171] border-[#EF4444]/30',
};

const dotColors: Record<BadgeTone, string> = {
  neutral: 'bg-[#8A9AAA]',
  accent: 'bg-[#38BDF8]',
  bus: 'bg-[#A78BFA]',
  success: 'bg-[#22C55E]',
  warning: 'bg-[#F59E0B]',
  danger: 'bg-[#EF4444]',
};

export const Badge: React.FC<BadgeProps> = ({
  tone = 'neutral',
  dot = false,
  className,
  children,
}) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium leading-4 rounded border whitespace-nowrap',
        toneClasses[tone],
        className
      )}
    >
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', dotColors[tone])} />}
      {children}
    </span>
  );
};
