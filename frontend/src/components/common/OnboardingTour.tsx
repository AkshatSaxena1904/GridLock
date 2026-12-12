import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PenTool, TrafficCone, Activity, Zap, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from './Button';

interface TourStep {
  title: string;
  description: string;
  anchorClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TOUR_STEPS: TourStep[] = [
  {
    title: 'Draw Custom Roads',
    description:
      'Select the pen tool on the left toolbar, click to place points, and double-click to finish. Crossing roads automatically create graph intersections.',
    anchorClass: 'left-[76px] top-1/2 -translate-y-1/2',
    icon: PenTool,
  },
  {
    title: 'Place Traffic Signals',
    description:
      'Use the signal tool to place cycling red/green lights at intersections. Live A* cars detect red phases and queue smoothly.',
    anchorClass: 'left-[76px] top-[56%] -translate-y-1/2',
    icon: TrafficCone,
  },
  {
    title: 'Live Metrics & Heatmap',
    description:
      'Track live average trip time, cars on the road, and toggle the GPU congestion heatmap in the collapsible right glass panel.',
    anchorClass: 'right-[392px] top-[76px]',
    icon: Activity,
  },
  {
    title: 'Rush-Hour & Chaos Mode',
    description:
      'Slide the timeline to vary rush-hour spawn rates, or trigger Chaos to close a random road and watch A* cars reroute.',
    anchorClass: 'right-[392px] top-[180px]',
    icon: Zap,
  },
];

interface OnboardingTourProps {
  open: boolean;
  onClose: () => void;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ open, onClose }) => {
  const [stepIdx, setStepIdx] = useState(0);

  const step = TOUR_STEPS[stepIdx] ?? TOUR_STEPS[0]!;
  const Icon = step.icon;
  const isLast = stepIdx === TOUR_STEPS.length - 1;

  const handleClose = () => {
    setStepIdx(0);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key={`tour-step-${stepIdx}`}
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className={`fixed z-40 w-[300px] max-w-[calc(100vw-32px)] glass-tooltip p-panel space-y-3 ${step.anchorClass}`}
          role="dialog"
          aria-label="Onboarding tour"
        >
          <div className="flex items-start justify-between gap-gap">
            <div className="flex items-center gap-gap">
              <div className="w-7 h-7 rounded-control bg-accent/15 border border-border-strong flex items-center justify-center text-accent shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[10px] font-medium text-accent uppercase tracking-wider">
                  Step {stepIdx + 1} of {TOUR_STEPS.length}
                </div>
                <h3 className="text-xs font-semibold text-text-primary">{step.title}</h3>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Skip tour"
              className="p-1 rounded-control text-text-muted hover:text-text-primary hover:bg-bg-glass-hover transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-text-secondary leading-relaxed">{step.description}</p>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={handleClose}
              className="text-[11px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            >
              Skip tour
            </button>

            <div className="flex items-center gap-1.5">
              {stepIdx > 0 && (
                <Button
                  variant="ghost"
                  size="xs"
                  leftIcon={<ChevronLeft className="w-3 h-3" />}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  Back
                </Button>
              )}
              <Button
                variant="primary"
                size="xs"
                rightIcon={!isLast ? <ChevronRight className="w-3 h-3" /> : undefined}
                onClick={() => {
                  if (isLast) handleClose();
                  else setStepIdx((i) => i + 1);
                }}
              >
                {isLast ? 'Done' : 'Next'}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
