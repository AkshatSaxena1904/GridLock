import { create } from 'zustand';
import { INITIAL_SIMULATIONS } from '../data/mockSimulations';
import { CITY_NETWORKS, DEFAULT_MAP_LAYERS } from '../data/mockTrafficData';
import { collaborationClient } from '../services/collaborationClient';
import { formatIndianDate } from '../utils/formatters';
import type {
  ScenarioModification,
  ScenarioViewMode,
  Simulation,
  SimulationRunState,
} from '../types/simulation';
import type { MapLayer, MapLayerId } from '../types/traffic';

export interface SelectedTarget {
  type: 'road' | 'intersection';
  id: string;
}

interface CreateSimulationInput {
  name: string;
  cityId: string;
  description: string;
  scenarioName: string;
  tags: string[];
}

interface ScenarioState {
  simulations: Simulation[];
  activeSimulationId: string;
  selectedTarget: SelectedTarget | null;
  layers: MapLayer[];
  viewMode: ScenarioViewMode;
  runState: SimulationRunState;

  selectSimulation: (simId: string) => void;
  createSimulation: (input: CreateSimulationInput) => Simulation;
  setActiveScenario: (scenarioId: string) => void;
  selectTarget: (target: SelectedTarget | null) => void;
  toggleLayer: (layerId: MapLayerId) => void;
  setLayerVisibility: (layerId: MapLayerId, visible: boolean) => void;
  setViewMode: (mode: ScenarioViewMode) => void;

  addModification: (mod: Omit<ScenarioModification, 'id' | 'createdAt' | 'createdBy'>) => void;
  removeModification: (modId: string) => void;
  toggleModification: (modId: string) => void;
  clearModifications: () => void;

  // Simulation runtime controls
  setRunState: (partial: Partial<SimulationRunState>) => void;
  setTimeOfDay: (minutes: number) => void;
  resetSimulationRun: () => void;
}

const DEFAULT_RUN_STATE: SimulationRunState = {
  status: 'idle',
  progress: 0,
  currentPhase: 'Ready to simulate',
  timeOfDayMinutes: 510, // 08:30 AM Peak
  lastRunAt: 'Today, 16:40',
  elapsedMs: 0,
};

export const useScenarioStore = create<ScenarioState>((set, get) => ({
  simulations: INITIAL_SIMULATIONS,
  activeSimulationId: INITIAL_SIMULATIONS[0].id,
  selectedTarget: { type: 'road', id: 'hyd-hitec-main' },
  layers: DEFAULT_MAP_LAYERS,
  viewMode: 'modified',
  runState: DEFAULT_RUN_STATE,

  selectSimulation: (simId) => {
    const sim = get().simulations.find((s) => s.id === simId);
    if (!sim) return;
    const network = CITY_NETWORKS[sim.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
    const defaultRoad = network.roads[0];
    set({
      activeSimulationId: simId,
      selectedTarget: defaultRoad ? { type: 'road', id: defaultRoad.id } : null,
      viewMode: 'modified',
      runState: {
        ...DEFAULT_RUN_STATE,
        status: sim.status === 'completed' ? 'completed' : 'idle',
        progress: sim.status === 'completed' ? 100 : 0,
        currentPhase:
          sim.status === 'completed'
            ? 'Simulation converged — results ready'
            : 'Ready to simulate',
      },
    });
  },

  createSimulation: (input) => {
    const network = CITY_NETWORKS[input.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
    const id = `sim-${Date.now()}`;
    const baseId = `scen-base-${Date.now()}`;
    const modId = `scen-mod-${Date.now()}`;
    const now = new Date();
    const formattedDate = formatIndianDate(now);

    const newSim: Simulation = {
      id,
      name: input.name.trim(),
      description:
        input.description.trim() ||
        `Urban mobility scenario evaluation for ${network.cityName}.`,
      interventionSummary:
        input.description.trim() ||
        'Custom corridor intervention and traffic flow evaluation',
      cityId: network.cityId,
      cityName: network.cityName,
      locality: `${network.roads[0]?.district ?? network.cityName}, ${network.cityName}`,
      regionLabel: `${network.cityName} Core Network`,
      owner: 'You',
      ownerRole: 'Urban Planner',
      lastModified: formattedDate,
      status: 'draft',
      scenarioCount: 2,
      activeScenarioId: modId,
      tags: input.tags.length > 0 ? input.tags : ['Bus Priority', network.cityName],
      collaborators: [
        {
          id: 'col-self',
          name: 'You',
          initials: 'YO',
          role: 'Owner',
          color: '#38BDF8',
          online: true,
        },
      ],
      scenarios: [
        {
          id: baseId,
          name: 'Observed Baseline',
          description: `Baseline road network state for ${network.cityName}.`,
          isBaseline: true,
          modifications: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: modId,
          name: input.scenarioName.trim() || 'Scenario A: Proposed Intervention',
          description: 'Editable working scenario.',
          isBaseline: false,
          modifications: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
      ],
    };

    set((state) => ({
      simulations: [newSim, ...state.simulations],
      activeSimulationId: newSim.id,
      selectedTarget: network.roads[0] ? { type: 'road', id: network.roads[0].id } : null,
      viewMode: 'modified',
      runState: {
        ...DEFAULT_RUN_STATE,
        status: 'idle',
        progress: 0,
        lastRunAt: null,
      },
    }));

    return newSim;
  },

  setActiveScenario: (scenarioId) =>
    set((state) => ({
      simulations: state.simulations.map((sim) =>
        sim.id === state.activeSimulationId
          ? { ...sim, activeScenarioId: scenarioId }
          : sim
      ),
    })),

  selectTarget: (target) => set({ selectedTarget: target }),

  toggleLayer: (layerId) =>
    set((state) => ({
      layers: state.layers.map((layer) =>
        layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
      ),
    })),

  setLayerVisibility: (layerId, visible) =>
    set((state) => ({
      layers: state.layers.map((layer) =>
        layer.id === layerId ? { ...layer, visible } : layer
      ),
    })),

  setViewMode: (mode) => set({ viewMode: mode }),

  addModification: (modInput) => {
    const { activeSimulationId } = get();
    const newMod: ScenarioModification = {
      ...modInput,
      id: `mod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      createdBy: 'You',
    };

    collaborationClient.broadcastModification(activeSimulationId, newMod);

    set((state) => ({
      viewMode: 'modified',
      simulations: state.simulations.map((sim) => {
        if (sim.id !== state.activeSimulationId) return sim;
        const targetScenarioId =
          sim.scenarios.find((sc) => sc.id === sim.activeScenarioId && !sc.isBaseline)?.id ??
          sim.scenarios.find((sc) => !sc.isBaseline)?.id ??
          sim.activeScenarioId;

        return {
          ...sim,
          activeScenarioId: targetScenarioId,
          lastModified: 'Just now',
          status: sim.status === 'completed' ? 'ready' : sim.status,
          scenarios: sim.scenarios.map((sc) => {
            if (sc.id !== targetScenarioId) return sc;
            // Replace same-type modification on the same target to prevent conflicting duplicates
            const filtered = sc.modifications.filter(
              (m) => !(m.targetId === newMod.targetId && m.type === newMod.type)
            );
            return {
              ...sc,
              updatedAt: new Date().toISOString(),
              modifications: [newMod, ...filtered],
            };
          }),
        };
      }),
      runState: {
        ...state.runState,
        status: 'idle',
        progress: 0,
        currentPhase: 'Modifications updated — run simulation to evaluate',
      },
    }));
  },

  removeModification: (modId) =>
    set((state) => ({
      simulations: state.simulations.map((sim) => {
        if (sim.id !== state.activeSimulationId) return sim;
        return {
          ...sim,
          lastModified: 'Just now',
          scenarios: sim.scenarios.map((sc) =>
            sc.id === sim.activeScenarioId
              ? {
                  ...sc,
                  modifications: sc.modifications.filter((m) => m.id !== modId),
                }
              : sc
          ),
        };
      }),
    })),

  toggleModification: (modId) =>
    set((state) => ({
      simulations: state.simulations.map((sim) => {
        if (sim.id !== state.activeSimulationId) return sim;
        return {
          ...sim,
          lastModified: 'Just now',
          scenarios: sim.scenarios.map((sc) =>
            sc.id === sim.activeScenarioId
              ? {
                  ...sc,
                  modifications: sc.modifications.map((m) =>
                    m.id === modId ? { ...m, enabled: !m.enabled } : m
                  ),
                }
              : sc
          ),
        };
      }),
    })),

  clearModifications: () =>
    set((state) => ({
      simulations: state.simulations.map((sim) => {
        if (sim.id !== state.activeSimulationId) return sim;
        return {
          ...sim,
          scenarios: sim.scenarios.map((sc) =>
            sc.id === sim.activeScenarioId && !sc.isBaseline
              ? { ...sc, modifications: [] }
              : sc
          ),
        };
      }),
    })),

  setRunState: (partial) =>
    set((state) => ({
      runState: { ...state.runState, ...partial },
    })),

  setTimeOfDay: (minutes) =>
    set((state) => ({
      runState: {
        ...state.runState,
        timeOfDayMinutes: Math.max(360, Math.min(1320, Math.round(minutes))),
      },
    })),

  resetSimulationRun: () =>
    set((state) => ({
      runState: {
        ...state.runState,
        status: 'idle',
        progress: 0,
        currentPhase: 'Ready to simulate',
        timeOfDayMinutes: 510,
      },
    })),
}));

/** Selector helpers */
export function getActiveSimulation(state: ScenarioState): Simulation {
  return (
    state.simulations.find((s) => s.id === state.activeSimulationId) ??
    state.simulations[0]
  );
}

export function getActiveModifications(sim: Simulation): ScenarioModification[] {
  const sc =
    sim.scenarios.find((s) => s.id === sim.activeScenarioId) ??
    sim.scenarios.find((s) => !s.isBaseline) ??
    sim.scenarios[0];
  return sc?.modifications ?? [];
}
