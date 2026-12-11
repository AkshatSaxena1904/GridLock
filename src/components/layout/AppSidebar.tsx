import React from 'react';
import {
  LayoutGrid,
  Network,
  Map,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../../store/useAppStore';
import { useScenarioStore } from '../../store/useScenarioStore';
import type { ActivePage } from '../../types/simulation';

interface NavItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRIMARY_NAV: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'simulations', label: 'Simulations', icon: Network },
  { id: 'explore', label: 'Explore Map', icon: Map },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export const GridlockLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="w-6 h-6 rounded-[5px] bg-[#121B25] border border-[#253341] flex items-center justify-center shrink-0">
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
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
        <circle cx="8" cy="8" r="2.1" fill="#38BDF8" />
        <circle cx="16" cy="8" r="1.8" fill="#A78BFA" />
      </svg>
    </div>
    {!compact && (
      <span className="text-[14px] font-semibold tracking-[-0.01em] text-[#E7EDF4]">
        Gridlock
      </span>
    )}
  </div>
);

export const AppSidebar: React.FC = () => {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const sidebarCollapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const runStatus = useScenarioStore((s) => s.runState.status);

  return (
    <aside
      className={clsx(
        'h-full shrink-0 bg-[#0D141C] border-r border-[#253341]/80 flex flex-col transition-[width] duration-200 z-30',
        sidebarCollapsed ? 'w-[56px]' : 'w-[196px]'
      )}
    >
      {/* Brand header */}
      <div
        className={clsx(
          'h-12 flex items-center shrink-0',
          sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-4'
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
            className="p-1 text-[#667788] hover:text-[#E7EDF4] rounded transition-colors cursor-pointer"
            title="Collapse sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Primary workspace navigation */}
      <nav
        className="flex-1 pt-3 px-2.5 space-y-1 overflow-y-auto"
        aria-label="Main navigation"
      >
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePage(item.id)}
              title={sidebarCollapsed ? item.label : undefined}
              className={clsx(
                'w-full h-8 rounded-[5px] flex items-center transition-colors relative cursor-pointer group',
                sidebarCollapsed ? 'justify-center px-0' : 'px-2.5 gap-2.5',
                isActive
                  ? 'bg-[#121B25] text-[#E7EDF4]'
                  : 'text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#121B25]/50'
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r bg-[#38BDF8]" />
              )}
              <Icon
                className={clsx(
                  'w-4 h-4 shrink-0 transition-colors',
                  isActive ? 'text-[#38BDF8]' : 'text-[#738496] group-hover:text-[#C8D4E0]'
                )}
              />
              {!sidebarCollapsed && (
                <span className="text-[13px] font-medium truncate">{item.label}</span>
              )}
              {!sidebarCollapsed && item.id === 'simulations' && runStatus === 'running' && (
                <span className="ml-auto flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#38BDF8]" />
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom utility: Settings & User Profile */}
      <div className="p-2.5 border-t border-[#253341]/70 space-y-1">
        {sidebarCollapsed && (
          <button
            type="button"
            onClick={toggleSidebar}
            className="w-full h-8 rounded-[5px] flex items-center justify-center text-[#738496] hover:text-[#E7EDF4] hover:bg-[#121B25]/60 transition-colors cursor-pointer"
            title="Expand sidebar"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setActivePage('settings')}
          title={sidebarCollapsed ? 'Settings' : undefined}
          className={clsx(
            'w-full h-8 rounded-[5px] flex items-center transition-colors relative cursor-pointer group',
            sidebarCollapsed ? 'justify-center px-0' : 'px-2.5 gap-2.5',
            activePage === 'settings'
              ? 'bg-[#121B25] text-[#E7EDF4]'
              : 'text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#121B25]/50'
          )}
        >
          {activePage === 'settings' && (
            <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r bg-[#38BDF8]" />
          )}
          <Settings
            className={clsx(
              'w-4 h-4 shrink-0',
              activePage === 'settings'
                ? 'text-[#38BDF8]'
                : 'text-[#738496] group-hover:text-[#C8D4E0]'
            )}
          />
          {!sidebarCollapsed && (
            <span className="text-[13px] font-medium truncate">Settings</span>
          )}
        </button>

        {/* Minimal user profile row */}
        <div
          className={clsx(
            'pt-1.5 mt-1 border-t border-[#253341]/50 flex items-center',
            sidebarCollapsed ? 'justify-center py-1' : 'px-2 py-1.5 gap-2.5'
          )}
          title="Arjun Sharma — Urban Mobility Planner"
        >
          <div className="w-6 h-6 rounded-full bg-[#182330] border border-[#253341] flex items-center justify-center text-[10px] font-medium text-[#E7EDF4] shrink-0">
            AS
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 leading-tight">
              <div className="text-[12px] font-medium text-[#E7EDF4] truncate">
                Arjun Sharma
              </div>
              <div className="text-[11px] text-[#738496] truncate">
                Mobility Planner
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
