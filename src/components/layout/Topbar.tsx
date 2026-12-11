import React from 'react';
import {
  ChevronRight,
  BarChart3,
  Layers,
  SlidersHorizontal,
  MessageSquare,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { getActiveProject, useProjectStore } from '../../store/useProjectStore';
import { formatReviewStage } from '../../utils/formatters';
import { Button } from '../common/Button';
import type { ActivePage } from '../../types/simulation';

const PAGE_LABELS: Record<ActivePage, string> = {
  'command-centre': 'Command Centre',
  network: 'Network Intelligence',
  interventions: 'Intervention Designer',
  impact: 'Impact Assessment',
  collaborate: 'Collaborative Planning',
  settings: 'Settings',
};

export const Topbar: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const leftPanelOpen = useAppStore((s) => s.leftPanelOpen);
  const setLeftPanelOpen = useAppStore((s) => s.setLeftPanelOpen);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const setRightPanelOpen = useAppStore((s) => s.setRightPanelOpen);

  const projects = useProjectStore((s) => s.projects);
  const activeProject = useProjectStore(getActiveProject);
  const selectProject = useProjectStore((s) => s.selectProject);
  const viewMode = useProjectStore((s) => s.viewMode);
  const setViewMode = useProjectStore((s) => s.setViewMode);

  const stageInfo = formatReviewStage(activeProject.reviewStage);

  if (activePage === 'command-centre' || activePage === 'settings') {
    return (
      <header className="h-12 shrink-0 bg-[#0B1016] border-b border-[#253341]/70 px-6 flex items-center justify-between z-20">
        <span className="text-[13px] font-medium text-[#91A0AF]">
          {PAGE_LABELS[activePage]}
        </span>
        <div className="flex items-center gap-3 text-[12px] text-[#738496]">
          <span className="hidden sm:inline">Urban Traffic Planning &amp; Decision Support</span>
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
        <ChevronRight className="w-3.5 h-3.5 text-[#5F7184] hidden sm:inline shrink-0" />
        <select
          aria-label="Active planning project"
          value={activeProject.id}
          onChange={(e) => selectProject(e.target.value)}
          className="bg-[#121B25] border border-[#253341] hover:border-[#34475B] text-xs font-medium text-[#E7EDF4] rounded-[5px] px-2.5 py-1 max-w-[230px] sm:max-w-[320px] truncate focus:outline-none focus:border-[#38BDF8] cursor-pointer"
        >
          {projects.map((proj) => (
            <option key={proj.id} value={proj.id} className="bg-[#0D141C] text-[#E7EDF4]">
              {proj.code} · {proj.name}
            </option>
          ))}
        </select>

        <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] text-[#91A0AF] pl-1">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: stageInfo.color }}
          />
          {stageInfo.label}
        </span>
      </div>

      {/* Right module controls */}
      <div className="flex items-center gap-2 shrink-0">
        {activePage === 'interventions' && (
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
                Proposed
              </button>
            </div>

            <div className="flex items-center gap-1 border-l border-[#253341] pl-2">
              <Button
                variant={leftPanelOpen ? 'accent-outline' : 'secondary'}
                size="xs"
                onClick={() => setLeftPanelOpen(!leftPanelOpen)}
                leftIcon={<Layers className="w-3.5 h-3.5" />}
                title="Toggle Layers Panel"
              >
                <span className="hidden xl:inline">Layers</span>
              </Button>
              <Button
                variant={rightPanelOpen ? 'accent-outline' : 'secondary'}
                size="xs"
                onClick={() => setRightPanelOpen(!rightPanelOpen)}
                leftIcon={<SlidersHorizontal className="w-3.5 h-3.5" />}
                title="Toggle Intervention Designer"
              >
                <span className="hidden xl:inline">Designer</span>
              </Button>
            </div>
          </>
        )}

        {activePage === 'interventions' && (
          <Button
            variant="secondary"
            size="xs"
            leftIcon={<BarChart3 className="w-3.5 h-3.5 text-[#38BDF8]" />}
            onClick={() => setActivePage('impact')}
          >
            Impact Report
          </Button>
        )}

        {activePage === 'impact' && (
          <Button
            variant="secondary"
            size="xs"
            leftIcon={<MessageSquare className="w-3.5 h-3.5 text-[#38BDF8]" />}
            onClick={() => setActivePage('collaborate')}
          >
            Review &amp; Sign-Off
          </Button>
        )}

        {activePage === 'collaborate' && (
          <Button
            variant="accent-outline"
            size="xs"
            leftIcon={<SlidersHorizontal className="w-3.5 h-3.5" />}
            onClick={() => setActivePage('interventions')}
          >
            Open Designer
          </Button>
        )}
      </div>
    </header>
  );
};
