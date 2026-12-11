import React from 'react';
import {
  Plus,
  ArrowUpRight,
  Network,
  GitBranch,
  MapPin,
  Users,
  Clock,
  Layers,
  Activity,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AVAILABLE_CITIES } from '../data/mockTrafficData';
import { useAppStore } from '../store/useAppStore';
import { useScenarioStore } from '../store/useScenarioStore';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { formatNumber } from '../utils/formatters';

export const Dashboard: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);
  const simulations = useScenarioStore((s) => s.simulations);
  const selectSimulation = useScenarioStore((s) => s.selectSimulation);
  const createSimulation = useScenarioStore((s) => s.createSimulation);

  const totalScenarios = simulations.reduce((s, sim) => s + sim.scenarios.length, 0);
  const totalRoadsMapped = AVAILABLE_CITIES.reduce((s, c) => s + c.totalRoadsMapped, 0);
  const activeCollabSessions = simulations.filter((sim) =>
    sim.collaborators.some((c) => c.online)
  ).length;

  const quickStats = [
    {
      label: 'Active Simulations',
      value: String(simulations.length),
      sub: 'Across 4 Indian metro networks',
      icon: Network,
      accent: '#38BDF8',
    },
    {
      label: 'Scenarios Created',
      value: String(totalScenarios),
      sub: 'Baseline & policy branches',
      icon: GitBranch,
      accent: '#A78BFA',
    },
    {
      label: 'Total Roads Mapped',
      value: formatNumber(totalRoadsMapped),
      sub: 'OSM ways indexed',
      icon: Layers,
      accent: '#22C55E',
    },
    {
      label: 'Collaborative Sessions',
      value: String(activeCollabSessions),
      sub: 'Yjs live rooms ready',
      icon: Users,
      accent: '#F59E0B',
    },
  ];

  const handleOpenSimulation = (simId: string) => {
    selectSimulation(simId);
    setActivePage('simulations');
  };

  const handleLaunchCity = (cityId: string, cityName: string) => {
    const existing = simulations.find((s) => s.cityId === cityId);
    if (existing) {
      handleOpenSimulation(existing.id);
    } else {
      createSimulation({
        name: `${cityName} Mobility Baseline Study`,
        cityId,
        description: `Exploratory urban traffic simulation for ${cityName}.`,
        scenarioName: 'Scenario A: Transit Priority',
        tags: [cityName, 'Baseline'],
      });
      setActivePage('simulations');
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0B0F14]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-7 py-6 space-y-6">
        {/* Welcome / Command Hero */}
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-5 rounded-md bg-[#111820] border border-[#263342] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
              <Activity className="w-3.5 h-3.5" />
              <span>Collaborative Urban Traffic Sandbox</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-[#E8EDF3] tracking-tight">
              What happens to your city if you redesign a corridor?
            </h1>
            <p className="text-xs sm:text-[13px] text-[#8A9AAA] leading-relaxed">
              Test dedicated bus lanes, road closures, speed calming, and signal retiming on real OpenStreetMap networks. Compare baseline congestion against proposed interventions before pouring concrete.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setActivePage('explore')}
              leftIcon={<MapPin className="w-4 h-4 text-[#8A9AAA]" />}
            >
              Explore Road Network
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setCreateModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Create New Simulation
            </Button>
          </div>
        </motion.section>

        {/* Quick Statistics Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-4 rounded bg-[#151E28] border border-[#263342] flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-medium text-[#8A9AAA]">{stat.label}</div>
                  <div className="text-2xl font-bold font-mono text-[#E8EDF3] tabular-nums mt-1">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-[#6B7E91] mt-1">{stat.sub}</div>
                </div>
                <div
                  className="p-2 rounded bg-[#0E141C] border border-[#263342]"
                  style={{ color: stat.accent }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </section>

        {/* Recent Simulations */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#E8EDF3]">Recent Simulations</h2>
              <p className="text-xs text-[#8A9AAA]">
                Select any project to launch its interactive GIS simulation workspace.
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#6B7E91]">
              {simulations.length} PROJECTS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {simulations.map((sim) => {
              const onlineCount = sim.collaborators.filter((c) => c.online).length;
              const modCount = sim.scenarios
                .filter((s) => !s.isBaseline)
                .reduce((acc, s) => acc + s.modifications.length, 0);

              return (
                <div
                  key={sim.id}
                  onClick={() => handleOpenSimulation(sim.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleOpenSimulation(sim.id);
                  }}
                  className="group p-4 rounded bg-[#151E28] hover:bg-[#192430] border border-[#263342] hover:border-[#38BDF8]/55 transition-colors cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#38BDF8]">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span>{sim.cityName}</span>
                          <span className="text-[#263342]">/</span>
                          <span className="text-[#8A9AAA] truncate">{sim.regionLabel}</span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#E8EDF3] group-hover:text-[#38BDF8] transition-colors mt-1 truncate">
                          {sim.name}
                        </h3>
                      </div>

                      <Badge
                        tone={
                          sim.status === 'completed'
                            ? 'success'
                            : sim.status === 'ready'
                              ? 'accent'
                              : 'neutral'
                        }
                        dot
                      >
                        {sim.status === 'completed'
                          ? 'Completed'
                          : sim.status === 'ready'
                            ? 'Ready'
                            : 'Draft'}
                      </Badge>
                    </div>

                    <p className="text-xs text-[#8A9AAA] line-clamp-2 leading-relaxed">
                      {sim.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {sim.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#0E141C] border border-[#263342] text-[10px] font-mono text-[#8A9AAA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#263342]/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8A9AAA]">
                    <div className="flex items-center gap-3">
                      <span>
                        Owner: <strong className="text-[#E8EDF3] font-medium">{sim.owner}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#6B7E91]">
                        <Clock className="w-3 h-3" />
                        {sim.lastModified}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <span className="text-[#E8EDF3]">{sim.scenarios.length} scenarios</span>
                      <span className="text-[#6B7E91]">·</span>
                      <span className="text-[#A78BFA]">{modCount} edits</span>
                      {onlineCount > 0 && (
                        <span className="text-[#22C55E] hidden sm:inline">
                          · {onlineCount} live
                        </span>
                      )}
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8] opacity-75 group-hover:opacity-100" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Available City Projects (OSM Graphs) */}
        <section className="space-y-3 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#E8EDF3]">Available Indian City Networks</h2>
              <p className="text-xs text-[#8A9AAA]">
                Pre-calibrated OpenStreetMap road topologies ready for scenario branching.
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#6B7E91]">OVERPASS SNAPSHOTS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {AVAILABLE_CITIES.map((city) => (
              <div
                key={city.cityId}
                className="p-3.5 rounded bg-[#111820] border border-[#263342] hover:border-[#36495E] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#E8EDF3]">{city.cityName}</span>
                    <span className="text-[10px] font-mono text-[#22C55E] bg-[#22C55E]/10 px-1.5 py-0.5 rounded">
                      OSM READY
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6B7E91] mt-0.5">{city.country}</div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-[#0B0F14] border border-[#263342]/70">
                      <div className="text-[10px] text-[#6B7E91]">Mapped Ways</div>
                      <div className="font-mono font-semibold text-[#E8EDF3] tabular-nums">
                        {formatNumber(city.totalRoadsMapped)}
                      </div>
                    </div>
                    <div className="p-2 rounded bg-[#0B0F14] border border-[#263342]/70">
                      <div className="text-[10px] text-[#6B7E91]">Signals / Bus</div>
                      <div className="font-mono font-semibold text-[#E8EDF3] tabular-nums">
                        {city.signalizedNodes} / {city.busRoutes}
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="xs"
                  fullWidth
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  onClick={() => handleLaunchCity(city.cityId, city.cityName)}
                >
                  Open {city.cityName} Workspace
                </Button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
