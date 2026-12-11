import React from 'react';
import { Plus, Map, ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { AVAILABLE_CITIES, CITY_NETWORKS } from '../data/mockTrafficData';
import { useAppStore } from '../store/useAppStore';
import { useScenarioStore } from '../store/useScenarioStore';
import type { SimulationStatus } from '../types/simulation';
import { Button } from '../components/common/Button';
import { CityMapThumbnail } from '../components/map/CityMapThumbnail';
import { formatNumber } from '../utils/formatters';

const STATUS_DISPLAY: Record<
  SimulationStatus,
  { label: string; dotColor: string; textColor: string }
> = {
  ready: {
    label: 'Ready',
    dotColor: '#38BDF8',
    textColor: '#91D8FA',
  },
  in_progress: {
    label: 'In progress',
    dotColor: '#F59E0B',
    textColor: '#F6C167',
  },
  running: {
    label: 'Running',
    dotColor: '#38BDF8',
    textColor: '#91D8FA',
  },
  completed: {
    label: 'Completed',
    dotColor: '#22C55E',
    textColor: '#6EE79E',
  },
  draft: {
    label: 'Draft',
    dotColor: '#738496',
    textColor: '#91A0AF',
  },
};

export const Dashboard: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const setCreateModalOpen = useAppStore((s) => s.setCreateModalOpen);
  const simulations = useScenarioStore((s) => s.simulations);
  const selectSimulation = useScenarioStore((s) => s.selectSimulation);
  const createSimulation = useScenarioStore((s) => s.createSimulation);

  const totalScenarios = simulations.reduce((sum, sim) => sum + sim.scenarios.length, 0);
  const totalRoadSegments = AVAILABLE_CITIES.reduce(
    (sum, city) => sum + city.totalRoadsMapped,
    0
  );
  const collaborativeSessions = simulations.filter((sim) =>
    sim.collaborators.some((c) => c.online)
  ).length;

  const stats = [
    { label: 'Active simulations', value: String(simulations.length) },
    { label: 'Scenarios created', value: String(totalScenarios) },
    {
      label: 'Road segments mapped (mock)',
      value: `${formatNumber(totalRoadSegments)}`,
    },
    { label: 'Collaborative sessions', value: String(collaborativeSessions) },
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
        name: `${cityName} — Corridor Traffic Study`,
        cityId,
        description: `Dedicated bus priority and junction optimization study for ${cityName}.`,
        scenarioName: 'Scenario A: Bus Priority & Junction Sync',
        tags: ['Bus Priority', cityName],
      });
      setActivePage('simulations');
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0B1016]">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 py-10 sm:py-12 space-y-12">
        {/* Minimalist Open Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="space-y-6 max-w-2xl"
        >
          <div className="space-y-2.5">
            <h1 className="text-[28px] sm:text-[34px] font-semibold text-[#E7EDF4] tracking-[-0.025em] leading-[1.15]">
              Understand your city&apos;s traffic.
            </h1>
            <p className="text-[16px] sm:text-[18px] font-normal text-[#C2CEDB] tracking-[-0.01em] leading-snug">
              Experiment with better streets. See the impact before implementation.
            </p>
            <p className="text-[14px] text-[#91A0AF] leading-relaxed pt-1 max-w-xl">
              Explore Indian road networks, test bus lanes, pedestrian zones and traffic
              interventions, and understand how they affect everyday mobility.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="md"
              onClick={() => setCreateModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Create New Simulation
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setActivePage('explore')}
              leftIcon={<Map className="w-4 h-4 text-[#91A0AF]" />}
            >
              Explore City Map
            </Button>
          </div>
        </motion.section>

        {/* Compact Horizontal Statistics Strip */}
        <section
          aria-label="Workspace statistics"
          className="border-y border-[#253341]/80 py-5"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 md:gap-y-0 md:divide-x md:divide-[#253341]/80">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? 'md:pr-6' : 'md:px-6'}
              >
                <div className="text-[22px] font-semibold font-mono text-[#E7EDF4] tabular-nums tracking-tight leading-none">
                  {stat.value}
                </div>
                <div className="text-[12px] text-[#91A0AF] mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Simulations — Clean Compact List */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[15px] font-semibold text-[#E7EDF4] tracking-[-0.01em]">
              Recent simulations
            </h2>
            <button
              type="button"
              onClick={() => setActivePage('simulations')}
              className="text-[12px] text-[#91A0AF] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              Open workspace
            </button>
          </div>

          <div className="border-t border-[#253341]/80 divide-y divide-[#253341]/60">
            {simulations.map((sim) => {
              const status = STATUS_DISPLAY[sim.status] ?? STATUS_DISPLAY.draft;
              return (
                <div
                  key={sim.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenSimulation(sim.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenSimulation(sim.id);
                    }
                  }}
                  className="group -mx-3 px-3 py-3.5 rounded-[6px] hover:bg-[#121B25] transition-colors cursor-pointer grid grid-cols-1 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.15fr)_auto_auto_auto_auto] items-center gap-y-2 md:gap-x-5"
                >
                  {/* Project name & intervention */}
                  <div className="min-w-0">
                    <div className="text-[14px] font-medium text-[#E7EDF4] group-hover:text-[#38BDF8] transition-colors truncate">
                      {sim.name}
                    </div>
                    <div className="text-[12px] text-[#91A0AF] truncate mt-0.5">
                      {sim.interventionSummary}
                    </div>
                  </div>

                  {/* City and locality */}
                  <div className="text-[13px] text-[#91A0AF] truncate">
                    {sim.locality}
                  </div>

                  {/* Number of scenarios */}
                  <div className="text-[12px] text-[#91A0AF] tabular-nums whitespace-nowrap md:text-right">
                    {sim.scenarios.length}{' '}
                    {sim.scenarios.length === 1 ? 'scenario' : 'scenarios'}
                  </div>

                  {/* Last updated date (DD MMM YYYY) */}
                  <div className="text-[12px] font-mono text-[#738496] tabular-nums whitespace-nowrap md:w-[92px] md:text-right">
                    {sim.lastModified}
                  </div>

                  {/* Status indicator */}
                  <div className="inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap md:w-[96px]">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: status.dotColor }}
                    />
                    <span style={{ color: status.textColor }}>{status.label}</span>
                  </div>

                  {/* Subtle chevron */}
                  <ChevronRight className="w-4 h-4 text-[#5F7184] group-hover:text-[#E7EDF4] transition-colors hidden md:block shrink-0" />
                </div>
              );
            })}
          </div>
        </section>

        {/* Available City Networks */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h2 className="text-[15px] font-semibold text-[#E7EDF4] tracking-[-0.01em]">
              Available city networks
            </h2>
            <p className="text-[12px] text-[#738496]">
              Sample OpenStreetMap road networks · Mixed Indian traffic profiles
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AVAILABLE_CITIES.map((city) => {
              const network = CITY_NETWORKS[city.cityId];
              return (
                <button
                  key={city.cityId}
                  type="button"
                  onClick={() => handleLaunchCity(city.cityId, city.cityName)}
                  className="group text-left rounded-[6px] bg-[#121B25] hover:bg-[#182330] border border-[#253341]/80 hover:border-[#34475B] transition-colors overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
                >
                  {network && <CityMapThumbnail network={network} />}

                  <div className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[14px] font-medium text-[#E7EDF4] group-hover:text-[#38BDF8] transition-colors">
                          {city.cityName}
                        </div>
                        <div className="text-[12px] text-[#91A0AF] mt-0.5">
                          {city.state}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#5F7184] group-hover:text-[#38BDF8] transition-colors shrink-0 mt-0.5" />
                    </div>

                    <div className="pt-2 border-t border-[#253341]/60 flex items-center justify-between gap-2 text-[12px]">
                      <span className="text-[#91A0AF] tabular-nums">
                        ~{formatNumber(city.totalRoadsMapped)} segments{' '}
                        <span className="text-[#667788]">(mock)</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#91A0AF]">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            backgroundColor:
                              city.availability === 'Available' ? '#22C55E' : '#38BDF8',
                          }}
                        />
                        {city.availability}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quiet Indian Traffic Modeling Scope Footer */}
        <footer className="pt-4 border-t border-[#253341]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#738496]">
          <span>
            Models mixed Indian road users: two-wheelers, auto-rickshaws, cars, city buses,
            metro feeders, commercial vehicles, cyclists and pedestrians.
          </span>
          <span className="shrink-0 font-mono text-[11px] text-[#5F7184]">
            Units: km · m · km/h · IST
          </span>
        </footer>
      </div>
    </div>
  );
};
