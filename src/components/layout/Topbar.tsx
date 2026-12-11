import React from 'react';
import {
  ChevronRight,
  Plus,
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
  simulations: 'Simulation Workspace',
  explore: 'Explore City Network',
  analytics: 'Scenario Analytics',
  settings: 'Platform Settings',
};

export const Topbar: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);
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

  return (
    <header className="h-12 shrink-0 bg-[#111820] border-b border-[#263342] px-4 flex items-center justify-between gap-3 z-20">
      {/* Left breadcrumb & project switcher */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs font-medium text-[#8A9AAA] hidden sm:inline">
          {PAGE_LABELS[activePage]}
        </span>
        {(activePage === 'simulations' || activePage === 'analytics' || activePage === 'explore') && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#5C6E80] hidden sm:inline shrink-0" />
            <select
              aria-label="Active simulation project"
              value={activeSim.id}
              onChange={(e) => selectSimulation(e.target.value)}
              className="bg-[#151E28] border border-[#263342] hover:border-[#36495E] text-xs font-medium text-[#E8EDF3] rounded px-2.5 py-1 max-w-[230px] sm:max-w-[300px] truncate focus:outline-none focus:border-[#38BDF8] cursor-pointer"
            >
              {simulations.map((sim) => (
                <option key={sim.id} value={sim.id} className="bg-[#111820] text-[#E8EDF3]">
                  {sim.cityName} — {sim.name}
                </option>
              ))}
            </select>
            <Badge
              tone={
                activeSim.status === 'completed'
                  ? 'success'
                  : activeSim.status === 'ready'
                    ? 'accent'
                    : 'neutral'
              }
              dot
              className="hidden lg:inline-flex"
            >
              {activeSim.status === 'completed'
                ? 'Simulated'
                : activeSim.status === 'ready'
                  ? 'Ready'
                  : 'Draft'}
            </Badge>
          </>
        )}
      </div>

      {/* Right contextual tools & collaborators */}
      <div className="flex items-center gap-2 shrink-0">
        {activePage === 'simulations' && (
          <>
            {/* Baseline vs Modified quick toggle */}
            <div className="hidden md:flex items-center bg-[#0B0F14] border border-[#263342] rounded p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('baseline')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer ${
                  viewMode === 'baseline'
                    ? 'bg-[#1B2633] text-[#E8EDF3]'
                    : 'text-[#8A9AAA] hover:text-[#E8EDF3]'
                }`}
              >
                Baseline
              </button>
              <button
                type="button"
                onClick={() => setViewMode('modified')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer ${
                  viewMode === 'modified'
                    ? 'bg-[#38BDF8]/18 text-[#38BDF8]'
                    : 'text-[#8A9AAA] hover:text-[#E8EDF3]'
                }`}
              >
                Modified
              </button>
            </div>

            {/* Panel toggles */}
            <div className="flex items-center gap-1 border-l border-[#263342] pl-2">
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

        {/* Collaborator presence avatars (Yjs preview) */}
        <div
          className="hidden lg:flex items-center gap-1.5 border-l border-[#263342] pl-2.5"
          title="Collaborative session presence (Yjs/WebSocket ready)"
        >
          <div className="flex -space-x-1.5">
            {activeSim.collaborators.slice(0, 3).map((collab) => (
              <div
                key={collab.id}
                className="w-6 h-6 rounded-full border border-[#111820] flex items-center justify-center text-[10px] font-semibold relative"
                style={{
                  backgroundColor: `${collab.color}22`,
                  color: collab.color,
                  borderColor: collab.online ? `${collab.color}88` : '#263342',
                }}
                title={`${collab.name} (${collab.role}) — ${collab.online ? 'Active' : 'Offline'}`}
              >
                {collab.initials}
                {collab.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#22C55E] border border-[#111820]" />
                )}
              </div>
            ))}
          </div>
          <span className="text-[11px] text-[#8A9AAA] font-mono hidden xl:inline-flex items-center gap-1">
            <Users className="w-3 h-3" />
            {onlineCollabs.length}
          </span>
        </div>

        {/* Context primary CTA */}
        {activePage === 'overview' && (
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => setCreateModalOpen(true)}
          >
            Create New Simulation
          </Button>
        )}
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
