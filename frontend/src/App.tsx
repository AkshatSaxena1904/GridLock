import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PanelRightClose, PanelRightOpen, Plus } from 'lucide-react';
import { useAppStore } from './store/useAppStore';
import { getActiveProject, useProjectStore } from './store/useProjectStore';
import { useComputedAssessment } from './hooks/useComputedAssessment';
import { AppSidebar } from './components/layout/AppSidebar';
import { MapView } from './components/map/MapView';
import type { MapControlActions } from './components/map/MapControls';
import { CreateProjectModal } from './components/interventions/CreateProjectModal';
import { OnboardingTour } from './components/common/OnboardingTour';
import { CommandCentre } from './pages/CommandCentre';
import { ImpactAssessment } from './pages/ImpactAssessment';
import { CollaborativePlanning } from './pages/CollaborativePlanning';
import { Settings } from './pages/Settings';
import type { ActivePage } from './types/simulation';

const NetworkIntelligence = lazy(() =>
  import('./pages/NetworkIntelligence').then((m) => ({
    default: m.NetworkIntelligence,
  }))
);
const InterventionDesigner = lazy(() =>
  import('./pages/InterventionDesigner').then((m) => ({
    default: m.InterventionDesigner,
  }))
);

const PANEL_TITLES: Record<ActivePage, string> = {
  'command-centre': 'Metrics',
  network: 'Layers & Network',
  interventions: 'Interventions',
  impact: 'Impact',
  collaborate: 'Review',
  settings: 'Settings',
};

const PanelFallback: React.FC = () => (
  <div className="p-panel text-xs text-text-secondary">Loading...</div>
);

export const App: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const syncFromHash = useAppStore((s) => s.syncFromHash);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const setRightPanelOpen = useAppStore((s) => s.setRightPanelOpen);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);

  const projects = useProjectStore((s) => s.projects);
  const activeProject = useProjectStore(getActiveProject);
  const selectProject = useProjectStore((s) => s.selectProject);
  const layers = useProjectStore((s) => s.layers);
  const selectedTarget = useProjectStore((s) => s.selectedTarget);
  const selectTarget = useProjectStore((s) => s.selectTarget);
  const viewMode = useProjectStore((s) => s.viewMode);
  const runState = useProjectStore((s) => s.runState);

  const { network, assessment } = useComputedAssessment();
  const [mapControls, setMapControls] = useState<MapControlActions | null>(null);
  const [tourOpen, setTourOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('gridlock-onboarding-done') !== '1';
  });

  const handleCloseTour = () => {
    setTourOpen(false);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('gridlock-onboarding-done', '1');
    }
  };

  const activeFlows =
    viewMode === 'baseline' ? assessment.baselineFlows : assessment.modifiedFlows;

  useEffect(() => {
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [syncFromHash]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg-main text-text-primary">
      {/* Full-screen base map */}
      <main className="absolute inset-0 z-0">
        <MapView
          network={network}
          roadStates={activeFlows}
          layers={layers}
          selectedTarget={selectedTarget}
          onSelectTarget={selectTarget}
          viewMode={viewMode}
          isSimulating={runState.status === 'running'}
          onControlsReady={setMapControls}
        />
      </main>

      {/* Left: Slim icon-only glass toolbar */}
      <AppSidebar mapControls={mapControls} onOpenTour={() => setTourOpen(true)} />

      {/* Right: Collapsible glass metrics panel with Framer Motion transitions */}
      <AnimatePresence mode="wait">
        {rightPanelOpen ? (
          <motion.aside
            key="right-panel-open"
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            aria-label="Metrics and controls panel"
            className="fixed top-hud right-hud bottom-hud w-[360px] max-w-[calc(100vw-88px)] z-20 glass-panel flex flex-col overflow-hidden"
          >
            <header className="px-panel py-3 border-b border-border-subtle flex items-center justify-between gap-gap shrink-0">
              <div className="min-w-0 flex-1 flex items-center gap-gap">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider shrink-0">
                  {PANEL_TITLES[activePage]}
                </span>
                <select
                  aria-label="Active project"
                  value={activeProject.id}
                  onChange={(e) => selectProject(e.target.value)}
                  className="min-w-0 flex-1 h-7 px-2 bg-bg-surface/80 border border-border-subtle hover:border-border-strong rounded-control text-xs text-text-primary truncate focus:outline-none focus:border-accent cursor-pointer"
                >
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id} className="bg-bg-surface text-text-primary">
                      {proj.cityName} · {proj.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(true)}
                  aria-label="New project"
                  title="New project"
                  className="w-7 h-7 rounded-control flex items-center justify-center text-text-secondary hover:text-accent hover:bg-bg-glass-hover transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setRightPanelOpen(false)}
                  aria-label="Collapse metrics panel"
                  title="Collapse panel"
                  className="w-7 h-7 rounded-control flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-glass-hover transition-colors cursor-pointer"
                >
                  <PanelRightClose className="w-4 h-4" />
                </button>
              </div>
            </header>

            <div className="flex-1 min-h-0 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                >
                  {activePage === 'command-centre' && <CommandCentre />}
                  {activePage === 'network' && (
                    <Suspense fallback={<PanelFallback />}>
                      <NetworkIntelligence />
                    </Suspense>
                  )}
                  {activePage === 'interventions' && (
                    <Suspense fallback={<PanelFallback />}>
                      <InterventionDesigner />
                    </Suspense>
                  )}
                  {activePage === 'impact' && <ImpactAssessment />}
                  {activePage === 'collaborate' && <CollaborativePlanning />}
                  {activePage === 'settings' && <Settings />}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="right-panel-collapsed"
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            onClick={() => setRightPanelOpen(true)}
            aria-label="Expand metrics panel"
            className="fixed top-hud right-hud z-20 group glass-panel w-10 h-10 flex items-center justify-center text-text-secondary hover:text-accent hover:border-border-strong transition-colors cursor-pointer"
          >
            <PanelRightOpen className="w-4 h-4" />
            <span
              role="tooltip"
              className="pointer-events-none absolute right-full mr-3 px-2.5 py-1 text-xs font-medium whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 glass-tooltip z-40"
            >
              Show metrics
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <OnboardingTour open={tourOpen} onClose={handleCloseTour} />
      <CreateProjectModal />
    </div>
  );
};

export default App;
