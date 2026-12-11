import React from 'react';
import {
  ChevronRight,
  Play,
  BarChart3,
  Layers,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { getActiveSimulation, useScenarioStore } from '../../store/useScenarioStore';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import type { ActivePage } from '../../types/simulation';

const PAGE_LABELS: Record<ActivePage, string> = {
  overview: 'Overview',
  simulations: 'Simulations',
  explore: 'Explore Map',
  analytics: 'Analytics',
  settings: 'Settings',
};

export const Topbar: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const leftPanelOpen = useAppStore((s) => s.leftPanelOpen);
  const setLeftPanelOpen = useAppStore((s) => s.setLeftPanelOpen);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const setRightPanelOpen = useAppStore((s) => s.setRightPanelOpen);

  const simulations = useScenarioStore((s) => s.simulations);
  const activeSim = useScenarioStore(getActiveSimulation);
  const selectSimulation = useScenarioStore((s) => s.selectSimulation);
  const viewMode = useScenarioStore((s) => s.viewMode);
  const setViewMode = useScenarioStore((s) => s.setViewMode);

  const onlineCollabs = activeSim.collaborators.filter((c) => c.online);

  // Minimal, whisper-quiet header on Overview and Settings
  if (activePage === 'overview' || activePage === 'settings') {
    return (
      <header className="h-12 shrink-0 bg-[#0B1016] border-b border-[#253341]/70 px-6 flex items-center justify-between z-20">
        <span className="text-[13px] font-medium text-[#91A0AF]">
          {PAGE_LABELS[activePage]}
        </span>
        <div className="flex items-center gap-3 text-[12px] text-[#738496]">
          <span className="hidden sm:inline">India Urban Mobility Sandbox</span>
          <span className="text-[#253341] hidden sm:inline">·</span>
          <span className="font-mono text-[11px] text-[#91A0AF] tabular-nums">
            IST (UTC+5:30)
          </span>
        </div>
      </header>
    );
  }

  return (
    <header className="h-12 shrink-0 bg-[#0D141C] border-b border-[#253341] px-4 flex items-center justify-between gap-3 z-20">
      {/* Left breadcrumb & project switcher */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs font-medium text-[#91A0AF] hidden sm:inline">
          {PAGE_LABELS[activePage]}
        </span>
        {(activePage === 'simulations' || activePage === 'analytics' || activePage === 'explore') && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#5F7184] hidden sm:inline shrink-0" />
            <select
              aria-label="Active simulation project"
              value={activeSim.id}
              onChange={(e) => selectSimulation(e.target.value)}
              className="bg-[#121B25] border border-[#253341] hover:border-[#34475B] text-xs font-medium text-[#E7EDF4] rounded-[5px] px-2.5 py-1 max-w-[230px] sm:max-w-[320px] truncate focus:outline-none focus:border-[#38BDF8] cursor-pointer"
            >
              {simulations.map((sim) => (
                <option key={sim.id} value={sim.id} className="bg-[#0D141C] text-[#E7EDF4]">
                  {sim.name}
                </option>
              ))}
            </select>
            <Badge
              tone={
                activeSim.status === 'completed'
                  ? 'success'
                  : activeSim.status === 'ready'
                    ? 'accent'
                    : activeSim.status === 'in_progress'
                      ? 'warning'
                      : 'neutral'
              }
              dot
              className="hidden lg:inline-flex"
            >
              {activeSim.status === 'completed'
                ? 'Completed'
                : activeSim.status === 'ready'
                  ? 'Ready'
                  : activeSim.status === 'in_progress'
                    ? 'In progress'
                    : 'Draft'}
            </Badge>
          </>
        )}
      </div>

      {/* Right contextual tools & collaborators */}
      <div className="flex items-center gap-2 shrink-0">
        {activePage === 'simulations' && (
          <>
            <div className="hidden md:flex items-center bg-[#0B1016] border border-[#253341] rounded-[5px] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('baseline')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer ${
                  viewMode === 'baseline'
                    ? 'bg-[#182330] text-[#E7EDF4]'
                    : 'text-[#91A0AF] hover:text-[#E7EDF4]'
                }`}
              >
                Baseline
              </button>
              <button
                type="button"
                onClick={() => setViewMode('modified')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer ${
                  viewMode === 'modified'
                    ? 'bg-[#38BDF8]/16 text-[#38BDF8]'
                    : 'text-[#91A0AF] hover:text-[#E7EDF4]'
                }`}
              >
                Modified
              </button>
            </div>

            <div className="flex items-center gap-1 border-l border-[#253341] pl-2">
              <Button
                variant={leftPanelOpen ? 'accent-outline' : 'secondary'}
                size="xs"
                onClick={() => setLeftPanelOpen(!leftPanelOpen)}
                leftIcon={<Layers className="w-3.5 h-3.5" />}
                title="Toggle Layers Sidebar"
              >
                <span className="hidden xl:inline">Layers</span>
              </Button>
              <Button
                variant={rightPanelOpen ? 'accent-outline' : 'secondary'}
                size="xs"
                onClick={() => setRightPanelOpen(!rightPanelOpen)}
                leftIcon={<SlidersHorizontal className="w-3.5 h-3.5" />}
                title="Toggle Scenario Editor"
              >
                <span className="hidden xl:inline">Editor</span>
              </Button>
            </div>
          </>
        )}

        <div
          className="hidden lg:flex items-center gap-1.5 border-l border-[#253341] pl-2.5"
          title="Collaborative session presence"
        >
          <div className="flex -space-x-1.5">
            {activeSim.collaborators.slice(0, 3).map((collab) => (
              <div
                key={collab.id}
                className="w-6 h-6 rounded-full border border-[#0D141C] flex items-center justify-center text-[10px] font-semibold relative"
                style={{
                  backgroundColor: `${collab.color}22`,
                  color: collab.color,
                  borderColor: collab.online ? `${collab.color}88` : '#253341',
                }}
                title={`${collab.name} (${collab.role}) — ${collab.online ? 'Active' : 'Offline'}`}
              >
                {collab.initials}
                {collab.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#22C55E] border border-[#0D141C]" />
                )}
              </div>
            ))}
          </div>
          <span className="text-[11px] text-[#91A0AF] font-mono hidden xl:inline-flex items-center gap-1">
            <Users className="w-3 h-3" />
            {onlineCollabs.length}
          </span>
        </div>

        {activePage === 'simulations' && (
          <Button
            variant="secondary"
            size="xs"
            leftIcon={<BarChart3 className="w-3.5 h-3.5 text-[#38BDF8]" />}
            onClick={() => setActivePage('analytics')}
          >
            Results
          </Button>
        )}
        {activePage === 'analytics' && (
          <Button
            variant="accent-outline"
            size="xs"
            leftIcon={<Play className="w-3 h-3" />}
            onClick={() => setActivePage('simulations')}
          >
            Open Workspace
          </Button>
        )}
      </div>
    </header>
  );
};
