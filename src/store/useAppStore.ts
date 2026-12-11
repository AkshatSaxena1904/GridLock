import { create } from 'zustand';
import type { ActivePage } from '../types/simulation';

export type SpeedUnit = 'kmh' | 'mph';
export type MapBasemapStyle = 'dark-osm' | 'tactical-grid';

interface AppState {
  activePage: ActivePage;
  sidebarCollapsed: boolean;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  bottomPanelCollapsed: boolean;
  createModalOpen: boolean;
  speedUnit: SpeedUnit;
  basemapStyle: MapBasemapStyle;
  enableWasmPreview: boolean;
  enableRealtimePreview: boolean;

  setActivePage: (page: ActivePage) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setLeftPanelOpen: (open: boolean) => void;
  setRightPanelOpen: (open: boolean) => void;
  setBottomPanelCollapsed: (collapsed: boolean) => void;
  setCreateModalOpen: (open: boolean) => void;
  setSpeedUnit: (unit: SpeedUnit) => void;
  setBasemapStyle: (style: MapBasemapStyle) => void;
  setEnableWasmPreview: (val: boolean) => void;
  setEnableRealtimePreview: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activePage: 'overview',
  sidebarCollapsed: false,
  leftPanelOpen: true,
  rightPanelOpen: true,
  bottomPanelCollapsed: false,
  createModalOpen: false,
  speedUnit: 'kmh',
  basemapStyle: 'dark-osm',
  enableWasmPreview: true,
  enableRealtimePreview: true,

  setActivePage: (page) => set({ activePage: page }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setLeftPanelOpen: (open) => set({ leftPanelOpen: open }),
  setRightPanelOpen: (open) => set({ rightPanelOpen: open }),
  setBottomPanelCollapsed: (collapsed) => set({ bottomPanelCollapsed: collapsed }),
  setCreateModalOpen: (open) => set({ createModalOpen: open }),
  setSpeedUnit: (unit) => set({ speedUnit: unit }),
  setBasemapStyle: (style) => set({ basemapStyle: style }),
  setEnableWasmPreview: (val) => set({ enableWasmPreview: val }),
  setEnableRealtimePreview: (val) => set({ enableRealtimePreview: val }),
}));
