import React from 'react';
import { clsx } from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent-outline';
export type ButtonSize = 'xs' | 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#38BDF8] text-[#07111A] hover:bg-[#58C9FA] active:bg-[#22B0EE] font-semibold border border-[#38BDF8]',
  secondary:
    'bg-[#151E28] text-[#E8EDF3] hover:bg-[#1C2836] active:bg-[#111820] border border-[#263342] hover:border-[#36495E] font-medium',
  ghost:
    'bg-transparent text-[#8A9AAA] hover:text-[#E8EDF3] hover:bg-[#151E28] border border-transparent font-medium',
  danger:
    'bg-[#EF4444]/15 text-[#FCA5A5] hover:bg-[#EF4444]/25 border border-[#EF4444]/40 font-medium',
  'accent-outline':
    'bg-[#38BDF8]/10 text-[#38BDF8] hover:bg-[#38BDF8]/20 border border-[#38BDF8]/40 font-medium',
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'h-7 px-2.5 text-[11px] gap-1.5 rounded',
  sm: 'h-8 px-3 text-xs gap-1.5 rounded',
  md: 'h-9 px-3.5 text-[13px] gap-2 rounded-md',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'sm',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  disabled,
  ...rest
}) => {
  return (
    <button
      type={rest.type ?? 'button'}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150 select-none cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        disabled && 'opacity-45 pointer-events-none',
        className
      )}
      {...rest}
    >
      {leftIcon && <span className="shrink-0 inline-flex items-center">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="shrink-0 inline-flex items-center">{rightIcon}</span>}
    </button>
  );
};
