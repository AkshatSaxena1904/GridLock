import React from 'react';
import {
  Cpu,
  Globe,
  Radio,
  Database,
  Shield,
  Sliders,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { simulationEngine } from '../services/simulationEngine';
import { collaborationClient } from '../services/collaborationClient';
import { getActiveSimulation, useScenarioStore } from '../store/useScenarioStore';
import { Badge } from '../components/common/Badge';

export const Settings: React.FC = () => {
  const speedUnit = useAppStore((s) => s.speedUnit);
  const setSpeedUnit = useAppStore((s) => s.setSpeedUnit);
  const basemapStyle = useAppStore((s) => s.basemapStyle);
  const setBasemapStyle = useAppStore((s) => s.setBasemapStyle);
  const enableWasmPreview = useAppStore((s) => s.enableWasmPreview);
  const setEnableWasmPreview = useAppStore((s) => s.setEnableWasmPreview);
  const enableRealtimePreview = useAppStore((s) => s.enableRealtimePreview);
  const setEnableRealtimePreview = useAppStore((s) => s.setEnableRealtimePreview);

  const activeSim = useScenarioStore(getActiveSimulation);

  return (
    <div className="h-full overflow-y-auto bg-[#0B0F14]">
      <div className="max-w-4xl mx-auto px-5 sm:px-7 py-6 space-y-5">
        <div className="border-b border-[#263342] pb-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
            Workstation Configuration
          </div>
          <h1 className="text-lg font-semibold text-[#E8EDF3] mt-0.5">
            Platform Settings & Architecture Integrations
          </h1>
          <p className="text-xs text-[#8A9AAA] mt-0.5">
            Configure display units, map rendering preferences, and inspect upcoming backend & WASM integration hooks.
          </p>
        </div>

        {/* Display & GIS Preferences */}
        <section className="p-4 rounded bg-[#151E28] border border-[#263342] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E8EDF3]">
            <Sliders className="w-4 h-4 text-[#38BDF8]" />
            <span>Map & Telemetry Preferences</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded bg-[#0E141C] border border-[#263342] space-y-2">
              <div className="text-xs font-medium text-[#E8EDF3]">Speed & Distance Units</div>
              <div className="text-[11px] text-[#8A9AAA]">
                Used across corridor inspectors and analytics charts.
              </div>
              <div className="flex gap-1.5 pt-1">
                {(['kmh', 'mph'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setSpeedUnit(u)}
                    className={`px-3 py-1 rounded text-xs font-mono border cursor-pointer ${
                      speedUnit === u
                        ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#38BDF8]'
                        : 'bg-[#151E28] border-[#263342] text-[#8A9AAA]'
                    }`}
                  >
                    {u === 'kmh' ? 'Metric (km/h)' : 'Imperial (mph)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded bg-[#0E141C] border border-[#263342] space-y-2">
              <div className="text-xs font-medium text-[#E8EDF3]">Basemap Renderer</div>
              <div className="text-[11px] text-[#8A9AAA]">
                Toggle OpenStreetMap dark raster tiles beneath vector corridors.
              </div>
              <div className="flex gap-1.5 pt-1">
                {(
                  [
                    { id: 'dark-osm', label: 'Dark OSM Tiles' },
                    { id: 'tactical-grid', label: 'Vector Dark Grid' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBasemapStyle(opt.id)}
                    className={`px-3 py-1 rounded text-xs border cursor-pointer ${
                      basemapStyle === opt.id
                        ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#38BDF8]'
                        : 'bg-[#151E28] border-[#263342] text-[#8A9AAA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Readiness Modules */}
        <section className="p-4 rounded bg-[#151E28] border border-[#263342] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E8EDF3]">
              <Cpu className="w-4 h-4 text-[#A78BFA]" />
              <span>Integration Readiness (Frontend Prototype Mode)</span>
            </div>
            <Badge tone="accent">Mock Local Engine</Badge>
          </div>

          <div className="divide-y divide-[#263342]/70">
            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E8EDF3]">
                    Rust / WebAssembly Simulation Worker
                  </div>
                  <div className="text-[11px] text-[#8A9AAA]">
                    Active adapter: <code className="font-mono text-[#C5D1DD]">{simulationEngine.engineName}</code>
                  </div>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[#8A9AAA] cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={enableWasmPreview}
                  onChange={(e) => setEnableWasmPreview(e.target.checked)}
                  className="accent-[#38BDF8]"
                />
                Worker Stub
              </label>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Radio className="w-4 h-4 text-[#22C55E] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E8EDF3]">
                    Yjs + WebSockets Collaboration Sync
                  </div>
                  <div className="text-[11px] text-[#8A9AAA]">
                    Room channel:{' '}
                    <code className="font-mono text-[#C5D1DD]">
                      {collaborationClient.getRoomId(activeSim.id)}
                    </code>
                  </div>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[#8A9AAA] cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={enableRealtimePreview}
                  onChange={(e) => setEnableRealtimePreview(e.target.checked)}
                  className="accent-[#38BDF8]"
                />
                Presence UI
              </label>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E8EDF3]">
                    OpenStreetMap Overpass API Connector
                  </div>
                  <div className="text-[11px] text-[#8A9AAA]">
                    Prepared for live highway & traffic_signals bounding-box ingestion.
                  </div>
                </div>
              </div>
              <Badge tone="neutral">Snapshot Mode</Badge>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Database className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E8EDF3]">
                    Fastify + PostgreSQL / PostGIS Persistence
                  </div>
                  <div className="text-[11px] text-[#8A9AAA]">
                    Zustand stores serialize directly to GeoJSON + ScenarioModification DTOs.
                  </div>
                </div>
              </div>
              <Badge tone="neutral">In-Memory</Badge>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#8A9AAA] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E8EDF3]">
                    Authentication Provider (Clerk / Supabase Auth)
                  </div>
                  <div className="text-[11px] text-[#8A9AAA]">
                    Deferred for Stage 2 backend rollout.
                  </div>
                </div>
              </div>
              <Badge tone="neutral">Local Demo</Badge>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
