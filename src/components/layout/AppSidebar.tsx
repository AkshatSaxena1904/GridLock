import React from 'react';
import {
  LayoutDashboard,
  Network,
  Map,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Radio,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../../store/useAppStore';
import { getActiveSimulation, useScenarioStore } from '../../store/useScenarioStore';
import type { ActivePage } from '../../types/simulation';

interface NavItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'simulations', label: 'Simulations', icon: Network },
  { id: 'explore', label: 'Explore Map', icon: Map },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const GridlockLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="w-7 h-7 rounded bg-[#151E28] border border-[#263342] flex items-center justify-center shrink-0">
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
        <path
          d="M4 8H20M4 16H20M8 4V20M16 4V20"
          stroke="#2E4054"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M8 16V8H16"
          stroke="#38BDF8"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="8" r="2.2" fill="#38BDF8" />
        <circle cx="16" cy="8" r="2" fill="#A78BFA" />
        <circle cx="8" cy="16" r="2" fill="#22C55E" />
      </svg>
    </div>
    {!compact && (
      <div className="flex flex-col leading-none">
        <span className="text-[13px] font-bold tracking-[0.06em] text-[#E8EDF3]">
          GRIDLOCK
        </span>
        <span className="text-[10px] font-mono text-[#6B7E91] tracking-wider mt-0.5">
          MOBILITY LAB
        </span>
      </div>
    )}
  </div>
);

export const AppSidebar: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const sidebarCollapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);

  const activeSim = useScenarioStore(getActiveSimulation);
  const runStatus = useScenarioStore((s) => s.runState.status);

  return (
    <aside
      className={clsx(
        'h-full shrink-0 bg-[#111820] border-r border-[#263342] flex flex-col transition-[width] duration-200 z-30',
        sidebarCollapsed ? 'w-[58px]' : 'w-[220px]'
      )}
    >
      {/* Brand header */}
      <div
        className={clsx(
          'h-12 flex items-center border-b border-[#263342] shrink-0',
          sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3.5'
        )}
      >
        <button
          type="button"
          onClick={() => setActivePage('overview')}
          className="cursor-pointer focus:outline-none"
          title="Gridlock Overview"
        >
          <GridlockLogo compact={sidebarCollapsed} />
        </button>
        {!sidebarCollapsed && (
          <button
            type="button"
            onClick={toggleSidebar}
            className="p-1 text-[#8A9AAA] hover:text-[#E8EDF3] hover:bg-[#151E28] rounded transition-colors cursor-pointer"
            title="Collapse sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Create CTA */}
      <div className={clsx('p-2.5 border-b border-[#263342]/70', sidebarCollapsed && 'px-2')}>
        <button
          type="button"
          onClick={() => setCreateModalOpen(true)}
          title="Create New Simulation"
          className={clsx(
            'w-full h-8 rounded bg-[#38BDF8]/12 hover:bg-[#38BDF8]/20 border border-[#38BDF8]/35 text-[#38BDF8] text-xs font-medium flex items-center transition-colors cursor-pointer',
            sidebarCollapsed ? 'justify-center px-0' : 'justify-center gap-1.5 px-2.5'
          )}
        >
          <Plus className="w-3.5 h-3.5 shrink-0" />
          {!sidebarCollapsed && <span>New Simulation</span>}
        </button>
      </div>

      {/* Primary navigation */}
      <nav className="flex-1 py-2.5 px-2 space-y-0.5 overflow-y-auto" aria-label="Main navigation">
        {!sidebarCollapsed && (
          <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-[#5C6E80]">
            Workspace
          </div>
        )}
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePage(item.id)}
              title={sidebarCollapsed ? item.label : undefined}
              className={clsx(
                'w-full h-9 rounded flex items-center transition-colors relative cursor-pointer group',
                sidebarCollapsed ? 'justify-center px-0' : 'px-2.5 gap-2.5',
                isActive
                  ? 'bg-[#151E28] text-[#E8EDF3] border border-[#263342]'
                  : 'text-[#8A9AAA] hover:text-[#E8EDF3] hover:bg-[#151E28]/60 border border-transparent'
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-r bg-[#38BDF8]" />
              )}
              <Icon
                className={clsx(
                  'w-4 h-4 shrink-0',
                  isActive ? 'text-[#38BDF8]' : 'text-[#8A9AAA] group-hover:text-[#E8EDF3]'
                )}
              />
              {!sidebarCollapsed && (
                <span className="text-[13px] font-medium truncate">{item.label}</span>
              )}
              {!sidebarCollapsed && item.id === 'simulations' && runStatus === 'running' && (
                <span className="ml-auto flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38BDF8]" />
                </span>
              )}
              {!sidebarCollapsed && item.id === 'analytics' && runStatus === 'completed' && (
                <span className="ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#22C55E]/15 text-[#4ADE80]">
                  NEW
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Active session status card */}
      <div className="p-2.5 border-t border-[#263342] bg-[#0E141C]">
        {sidebarCollapsed ? (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={toggleSidebar}
              className="p-1.5 text-[#8A9AAA] hover:text-[#E8EDF3] hover:bg-[#151E28] rounded transition-colors cursor-pointer"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#8A9AAA]">
                <Radio className="w-3 h-3 text-[#22C55E]" />
                Active Project
              </span>
              <span className="text-[10px] font-mono text-[#5C6E80]">WASM-SIM</span>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('simulations')}
              className="w-full text-left p-2 rounded bg-[#151E28] hover:bg-[#1B2633] border border-[#263342] transition-colors cursor-pointer"
            >
              <div className="text-xs font-medium text-[#E8EDF3] truncate">
                {activeSim.name}
              </div>
              <div className="flex items-center justify-between mt-1 text-[11px] text-[#8A9AAA]">
                <span>{activeSim.cityName}</span>
                <span className="font-mono text-[10px] text-[#38BDF8]">
                  {activeSim.collaborators.filter((c) => c.online).length} online
                </span>
              </div>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
