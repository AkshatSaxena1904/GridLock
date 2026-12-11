import React from 'react';
import { useAppStore } from './store/useAppStore';
import { AppSidebar } from './components/layout/AppSidebar';
import { Topbar } from './components/layout/Topbar';
import { CreateSimulationModal } from './components/simulation/CreateSimulationModal';
import { Dashboard } from './pages/Dashboard';
import { SimulationWorkspace } from './pages/SimulationWorkspace';
import { ExploreMap } from './pages/ExploreMap';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';

export const App: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[#0B1016] text-[#E7EDF4]">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Topbar />
        <div className="flex-1 min-h-0 overflow-hidden relative">
          {activePage === 'overview' && <Dashboard />}
          {activePage === 'simulations' && <SimulationWorkspace />}
          {activePage === 'explore' && <ExploreMap />}
          {activePage === 'analytics' && <Analytics />}
          {activePage === 'settings' && <Settings />}
        </div>
      </div>

      {/* Global Project Creation Modal */}
      <CreateSimulationModal />
    </div>
  );
};

export default App;
