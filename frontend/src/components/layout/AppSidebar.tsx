import React from 'react';
import {
  Activity,
  Layers,
  SlidersHorizontal,
  BarChart3,
  MessageSquare,
  Settings,
  Play,
  Pause,
  Plus,
  Minus,
  Maximize2,
  Box,
  PenTool,
  TrafficCone,
  HelpCircle,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../../store/useAppStore';
import { useProjectStore } from '../../store/useProjectStore';
import { useSimulationRunner } from '../../hooks/useSimulationRunner';
import type { ActivePage } from '../../types/simulation';
import type { MapControlActions } from '../map/MapControls';

interface NavItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TOOLBAR_NAV: NavItem[] = [
  { id: 'command-centre', label: 'Metrics', icon: Activity },
  { id: 'network', label: 'Layers & Network', icon: Layers },
  { id: 'interventions', label: 'Interventions', icon: SlidersHorizontal },
  { id: 'impact', label: 'Impact', icon: BarChart3 },
  { id: 'collaborate', label: 'Review', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface ToolbarIconButtonProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

const ToolbarIconButton: React.FC<ToolbarIconButtonProps> = ({
  label,
  active = false,
  onClick,
  children,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={clsx(
      'relative group w-9 h-9 rounded-control flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-accent',
      active
        ? 'bg-accent/15 text-accent border border-border-strong'
        : 'text-text-secondary hover:text-text-primary hover:bg-bg-glass-hover border border-transparent'
    )}
  >
    {children}
    <span
      role="tooltip"
      className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 glass-tooltip z-40"
    >
      {label}
    </span>
  </button>
);

interface AppSidebarProps {
  mapControls: MapControlActions | null;
  onOpenTour?: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ mapControls, onOpenTour }) => {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const setRightPanelOpen = useAppStore((s) => s.setRightPanelOpen);

  const runStatus = useProjectStore((s) => s.runState.status);
  const isDrawingRoad = useProjectStore((s) => s.isDrawingRoad);
  const toggleDrawingRoad = useProjectStore((s) => s.toggleDrawingRoad);
  const isPlacingSignal = useProjectStore((s) => s.isPlacingSignal);
  const togglePlacingSignal = useProjectStore((s) => s.togglePlacingSignal);
  const { startSimulation, pauseSimulation } = useSimulationRunner();
  const isRunning = runStatus === 'running';

  const handleSelectNav = (page: ActivePage) => {
    if (activePage === page && rightPanelOpen) {
      setRightPanelOpen(false);
    } else {
      setActivePage(page);
      setRightPanelOpen(true);
    }
  };

  return (
    <aside
      aria-label="Primary toolbar"
      className="fixed left-hud top-1/2 -translate-y-1/2 z-30 glass-panel p-1.5 flex flex-col items-center gap-1"
    >
      {/* Brand mark */}
      <button
        type="button"
        onClick={() => handleSelectNav('command-centre')}
        aria-label="Gridlock"
        className="relative group w-9 h-9 rounded-control flex items-center justify-center text-accent hover:bg-bg-glass-hover transition-colors cursor-pointer mb-0.5"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
          <path
            d="M4 8H20M4 16H20M8 4V20M16 4V20"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M8 16V8H16"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="8" r="2.2" fill="currentColor" />
        </svg>
        <span
          role="tooltip"
          className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 glass-tooltip z-40"
        >
          Gridlock
        </span>
      </button>

      <div className="w-5 h-px bg-border-subtle my-0.5" />

      {/* Workspace icons */}
      {TOOLBAR_NAV.map((item) => {
        const Icon = item.icon;
        const isActive = rightPanelOpen && activePage === item.id;
        return (
          <ToolbarIconButton
            key={item.id}
            label={item.label}
            active={isActive}
            onClick={() => handleSelectNav(item.id)}
          >
            <Icon className="w-4 h-4" />
          </ToolbarIconButton>
        );
      })}

      <div className="w-5 h-px bg-border-subtle my-0.5" />

      {/* Draw Road & Simulation & map camera controls */}
      <ToolbarIconButton
        label={isDrawingRoad ? 'Cancel draw road' : 'Draw road'}
        active={isDrawingRoad}
        onClick={toggleDrawingRoad}
      >
        <PenTool className="w-4 h-4" />
      </ToolbarIconButton>

      <ToolbarIconButton
        label={isPlacingSignal ? 'Done placing signals' : 'Place signal'}
        active={isPlacingSignal}
        onClick={togglePlacingSignal}
      >
        <TrafficCone className="w-4 h-4" />
      </ToolbarIconButton>

      <ToolbarIconButton
        label={isRunning ? 'Pause simulation' : 'Run simulation'}
        active={isRunning}
        onClick={isRunning ? pauseSimulation : startSimulation}
      >
        {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </ToolbarIconButton>

      {mapControls && (
        <>
          <ToolbarIconButton label="Zoom in" onClick={mapControls.zoomIn}>
            <Plus className="w-4 h-4" />
          </ToolbarIconButton>
          <ToolbarIconButton label="Zoom out" onClick={mapControls.zoomOut}>
            <Minus className="w-4 h-4" />
          </ToolbarIconButton>
          <ToolbarIconButton label="Fit network" onClick={mapControls.fitNetwork}>
            <Maximize2 className="w-3.5 h-3.5" />
          </ToolbarIconButton>
          {!mapControls.isFallback && (
            <ToolbarIconButton
              label={mapControls.is3D ? '2D view' : '3D view'}
              active={mapControls.is3D}
              onClick={mapControls.toggle3D}
            >
              <Box className="w-3.5 h-3.5" />
            </ToolbarIconButton>
          )}
        </>
      )}

      {onOpenTour && (
        <ToolbarIconButton label="Quick tour" onClick={onOpenTour}>
          <HelpCircle className="w-3.5 h-3.5" />
        </ToolbarIconButton>
      )}
    </aside>
  );
};
