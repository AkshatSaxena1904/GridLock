import React, { Suspense, lazy, useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import { AppSidebar } from './components/layout/AppSidebar';
import { Topbar } from './components/layout/Topbar';
import { CreateProjectModal } from './components/interventions/CreateProjectModal';
import { CommandCentre } from './pages/CommandCentre';
import { ImpactAssessment } from './pages/ImpactAssessment';
import { CollaborativePlanning } from './pages/CollaborativePlanning';
import { Settings } from './pages/Settings';

// Code-split heavy MapLibre + deck.gl workspaces so Command Centre stays lightweight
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

const MapWorkspaceFallback: React.FC = () => (
  <div className="h-full w-full flex items-center justify-center bg-[#0B1016] text-xs text-[#91A0AF] font-mono">
    Loading geospatial network engine...
  </div>
);

export const App: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const syncFromHash = useAppStore((s) => s.syncFromHash);

  useEffect(() => {
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [syncFromHash]);

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[#0B1016] text-[#E7EDF4]">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Topbar />
        <div className="flex-1 min-h-0 overflow-hidden relative">
          {activePage === 'command-centre' && <CommandCentre />}
          {activePage === 'network' && (
            <Suspense fallback={<MapWorkspaceFallback />}>
              <NetworkIntelligence />
            </Suspense>
          )}
          {activePage === 'interventions' && (
            <Suspense fallback={<MapWorkspaceFallback />}>
              <InterventionDesigner />
            </Suspense>
          )}
          {activePage === 'impact' && <ImpactAssessment />}
          {activePage === 'collaborate' && <CollaborativePlanning />}
          {activePage === 'settings' && <Settings />}
        </div>
      </div>

      <CreateProjectModal />
    </div>
  );
};

export default App;
