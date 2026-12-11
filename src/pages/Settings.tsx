import React from 'react';
import { Cpu, Globe, Radio, Database, Shield, Sliders } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { simulationEngine } from '../services/simulationEngine';
import { collaborationClient } from '../services/collaborationClient';
import { getActiveProject, useProjectStore } from '../store/useProjectStore';
import { Badge } from '../components/common/Badge';

export const Settings: React.FC = () => {
  const basemapStyle = useAppStore((s) => s.basemapStyle);
  const setBasemapStyle = useAppStore((s) => s.setBasemapStyle);
  const enableWasmPreview = useAppStore((s) => s.enableWasmPreview);
  const setEnableWasmPreview = useAppStore((s) => s.setEnableWasmPreview);
  const enableRealtimePreview = useAppStore((s) => s.enableRealtimePreview);
  const setEnableRealtimePreview = useAppStore((s) => s.setEnableRealtimePreview);

  const activeProject = useProjectStore(getActiveProject);

  return (
    <div className="h-full overflow-y-auto bg-[#0B1016]">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 py-8 space-y-6">
        <div className="border-b border-[#253341]/80 pb-4">
          <h1 className="text-[20px] font-semibold text-[#E7EDF4] tracking-[-0.015em]">
            Platform Settings
          </h1>
          <p className="text-[13px] text-[#91A0AF] mt-1">
            Indian metric defaults, geospatial renderer preferences, and B2G backend integration
            readiness.
          </p>
        </div>

        {/* Display & GIS Preferences */}
        <section className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-4">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#E7EDF4]">
            <Sliders className="w-4 h-4 text-[#38BDF8]" />
            <span>Map &amp; Regional Standards</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-[5px] bg-[#0B1016] border border-[#253341] space-y-1.5">
              <div className="text-xs font-medium text-[#E7EDF4]">Indian Mobility Standards</div>
              <div className="text-[11px] text-[#91A0AF]">
                Locked to Indian municipal engineering conventions.
              </div>
              <div className="pt-1.5 flex flex-wrap gap-1.5 text-[11px] font-mono text-[#E7EDF4]">
                <span className="px-2 py-0.5 rounded bg-[#121B25] border border-[#253341]">
                  km / m / km/h
                </span>
                <span className="px-2 py-0.5 rounded bg-[#121B25] border border-[#253341]">
                  IRC-106 PCU
                </span>
                <span className="px-2 py-0.5 rounded bg-[#121B25] border border-[#253341]">
                  INR (₹) · IST
                </span>
              </div>
            </div>

            <div className="p-3 rounded-[5px] bg-[#0B1016] border border-[#253341] space-y-2">
              <div className="text-xs font-medium text-[#E7EDF4]">Basemap Renderer</div>
              <div className="text-[11px] text-[#91A0AF]">
                Toggle OpenStreetMap dark raster tiles beneath vector corridors.
              </div>
              <div className="flex gap-1.5 pt-0.5">
                {(
                  [
                    { id: 'dark-osm', label: 'Dark OSM Tiles' },
                    { id: 'tactical-grid', label: 'Vector Grid' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBasemapStyle(opt.id)}
                    className={`px-3 py-1 rounded-[5px] text-xs border cursor-pointer ${
                      basemapStyle === opt.id
                        ? 'bg-[#38BDF8]/14 border-[#38BDF8] text-[#38BDF8]'
                        : 'bg-[#121B25] border-[#253341] text-[#91A0AF]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Readiness */}
        <section className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#E7EDF4]">
              <Cpu className="w-4 h-4 text-[#A78BFA]" />
              <span>Engine &amp; Infrastructure Adapters</span>
            </div>
            <Badge tone="accent">Local Prototype Mode</Badge>
          </div>

          <div className="divide-y divide-[#253341]/70">
            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E7EDF4]">
                    Rust / WebAssembly Simulation Worker
                  </div>
                  <div className="text-[11px] text-[#91A0AF]">
                    Active adapter:{' '}
                    <code className="font-mono text-[#C2CEDB]">
                      {simulationEngine.engineName}
                    </code>
                  </div>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[#91A0AF] cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={enableWasmPreview}
                  onChange={(e) => setEnableWasmPreview(e.target.checked)}
                  className="accent-[#38BDF8]"
                />
                Worker stub
              </label>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Radio className="w-4 h-4 text-[#22C55E] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E7EDF4]">
                    Yjs + WebSockets Multi-Agency Collaboration
                  </div>
                  <div className="text-[11px] text-[#91A0AF]">
                    Room channel:{' '}
                    <code className="font-mono text-[#C2CEDB]">
                      {collaborationClient.getRoomId(activeProject.id)}
                    </code>
                  </div>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[#91A0AF] cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={enableRealtimePreview}
                  onChange={(e) => setEnableRealtimePreview(e.target.checked)}
                  className="accent-[#38BDF8]"
                />
                Review sync
              </label>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E7EDF4]">
                    OpenStreetMap Overpass API Connector
                  </div>
                  <div className="text-[11px] text-[#91A0AF]">
                    Prepared for live Indian highway, flyover &amp; traffic signal extraction.
                  </div>
                </div>
              </div>
              <Badge tone="neutral">Sample Snapshots</Badge>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Database className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E7EDF4]">
                    Fastify + PostgreSQL / PostGIS Storage
                  </div>
                  <div className="text-[11px] text-[#91A0AF]">
                    Projects, interventions, and review threads map directly to PostGIS schemas.
                  </div>
                </div>
              </div>
              <Badge tone="neutral">In-Memory</Badge>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#91A0AF] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[#E7EDF4]">
                    Government RBAC &amp; SSO Integration
                  </div>
                  <div className="text-[11px] text-[#91A0AF]">
                    Ready for agency-scoped authentication (GHMC / HMDA / Police / Consultant).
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
