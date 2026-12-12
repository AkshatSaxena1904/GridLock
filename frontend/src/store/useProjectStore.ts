import { create } from 'zustand';
import { INITIAL_PROJECTS } from '../data/mockProjects';
import { CITY_NETWORKS, DEFAULT_MAP_LAYERS } from '../data/cities';
import { collaborationClient } from '../services/collaborationClient';
import { formatIndianDate, formatIndianDateTimeIst } from '../utils/formatters';
import type { PlanningProject, ReviewComment, ReviewStage } from '../types/project';
import type {
  Intervention,
  ScenarioViewMode,
  SimulationRunState,
} from '../types/simulation';
import type { MapLayer, MapLayerId } from '../types/traffic';
import { buildRoadGraph, type RoadGraph } from '../utils/roadGraph';
import {
  persistDrawnRoadToBackend,
  persistPlacedSignalToBackend,
} from '../services/apiClient';

export interface SelectedTarget {
  type: 'road' | 'intersection';
  id: string;
}

export interface DrawnRoadFeature {
  type: 'Feature';
  id: string;
  properties: {
    id: string;
    cityId: string;
    name: string;
    speedLimitKmh: number;
    createdAt: string;
  };
  geometry: {
    type: 'LineString';
    coordinates: [number, number][];
  };
}

export interface PlacedSignalFeature {
  id: string;
  cityId: string;
  nodeId?: string;
  coordinate: [number, number];
  cycleLengthSec: number;
  greenSplitSec: number;
  phaseOffsetSec: number;
  createdAt: string;
}

export interface LiveTrafficSample {
  timeLabel: string;
  avgTripTimeSec: number;
  carsOnRoad: number;
  congestionPct: number;
}

export interface LiveTrafficTelemetry {
  carsOnRoad: number;
  avgTripTimeSec: number;
  avgSpeedKmh: number;
  congestionPct: number;
  history: LiveTrafficSample[];
}

export interface CreateProjectInput {
  name: string;
  cityId: string;
  authority?: string;
  description: string;
  scenarioName: string;
  tags: string[];
}

interface ProjectStoreState {
  projects: PlanningProject[];
  activeProjectId: string;
  selectedTarget: SelectedTarget | null;
  layers: MapLayer[];
  viewMode: ScenarioViewMode;
  runState: SimulationRunState;
  drawnRoads: DrawnRoadFeature[];
  drawnRoadGraph: RoadGraph;
  isDrawingRoad: boolean;
  draftRoadPoints: [number, number][];
  placedSignals: PlacedSignalFeature[];
  isPlacingSignal: boolean;
  heatmapVisible: boolean;
  closedRoadIds: string[];
  liveTelemetry: LiveTrafficTelemetry;

  selectProject: (projectId: string) => void;
  createProject: (input: CreateProjectInput) => PlanningProject;
  setActiveScenario: (scenarioId: string) => void;
  selectTarget: (target: SelectedTarget | null) => void;
  toggleLayer: (layerId: MapLayerId) => void;
  setLayerVisibility: (layerId: MapLayerId, visible: boolean) => void;
  setViewMode: (mode: ScenarioViewMode) => void;

  // Interventions CRUD
  addIntervention: (
    item: Omit<Intervention, 'id' | 'createdAt' | 'createdBy'>
  ) => void;
  removeIntervention: (id: string) => void;
  toggleIntervention: (id: string) => void;
  clearInterventions: () => void;

  // Collaborative Planning actions
  setReviewStage: (stage: ReviewStage) => void;
  addReviewComment: (input: {
    targetType: 'road' | 'intersection' | 'scenario';
    targetId?: string;
    targetName: string;
    authorName: string;
    authorAgency: string;
    body: string;
  }) => void;
  toggleCommentResolved: (commentId: string) => void;
  toggleChecklistItem: (itemId: string) => void;

  // Simulation runtime controls
  setRunState: (partial: Partial<SimulationRunState>) => void;
  setTimeOfDay: (minutes: number) => void;
  resetSimulationRun: () => void;

  // Draw Road tool
  toggleDrawingRoad: () => void;
  addDraftRoadPoint: (coord: [number, number]) => void;
  finishDrawingRoad: (cityId: string) => void;
  cancelDrawingRoad: () => void;
  removeDrawnRoad: (id: string) => void;

  // Place Signal tool
  togglePlacingSignal: () => void;
  placeSignalAt: (cityId: string, coord: [number, number], nodeId?: string) => void;
  cancelPlacingSignal: () => void;
  removePlacedSignal: (id: string) => void;

  // Live telemetry & heatmap
  toggleHeatmap: () => void;
  pushLiveTelemetry: (sample: {
    carsOnRoad: number;
    avgTripTimeSec: number;
    avgSpeedKmh: number;
    congestionPct: number;
  }) => void;

  // Chaos mode (random road closure)
  triggerChaosClosure: (availableRoadIds: string[]) => void;
  clearChaosClosures: () => void;
}

const DEFAULT_RUN_STATE: SimulationRunState = {
  status: 'idle',
  progress: 0,
  currentPhase: 'Ready to evaluate scenario',
  timeOfDayMinutes: 570, // 09:30 AM IST Peak
  lastRunAt: '11 Dec 2026, 17:15 IST',
  elapsedMs: 0,
};

export const useProjectStore = create<ProjectStoreState>((set, get) => ({
  projects: INITIAL_PROJECTS,
  activeProjectId: INITIAL_PROJECTS[0].id,
  selectedTarget: { type: 'road', id: 'hyd-hitec-main' },
  layers: DEFAULT_MAP_LAYERS,
  viewMode: 'modified',
  runState: DEFAULT_RUN_STATE,
  drawnRoads: [],
  drawnRoadGraph: { nodes: [], edges: [] },
  isDrawingRoad: false,
  draftRoadPoints: [],
  placedSignals: [],
  isPlacingSignal: false,
  heatmapVisible: true,
  closedRoadIds: [],
  liveTelemetry: {
    carsOnRoad: 0,
    avgTripTimeSec: 0,
    avgSpeedKmh: 0,
    congestionPct: 0,
    history: [],
  },

  selectProject: (projectId) => {
    const proj = get().projects.find((p) => p.id === projectId);
    if (!proj) return;
    const network = CITY_NETWORKS[proj.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
    const defaultRoad = network.roads[0];
    set({
      activeProjectId: projectId,
      selectedTarget: defaultRoad ? { type: 'road', id: defaultRoad.id } : null,
      viewMode: 'modified',
      runState: {
        ...DEFAULT_RUN_STATE,
        status: proj.status === 'completed' ? 'completed' : 'idle',
        progress: proj.status === 'completed' ? 100 : 0,
        currentPhase:
          proj.status === 'completed'
            ? 'Equilibrium converged — impact report ready'
            : 'Ready to evaluate scenario',
      },
    });
  },

  createProject: (input) => {
    const network = CITY_NETWORKS[input.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
    const id = `proj-${Date.now()}`;
    const baseId = `scen-base-${Date.now()}`;
    const modId = `scen-mod-${Date.now()}`;
    const now = new Date();
    const formattedDate = formatIndianDate(now);
    const cityPrefix = network.cityName.slice(0, 3).toUpperCase();

    const newProj: PlanningProject = {
      id,
      code: `${cityPrefix}-2026-${String(get().projects.length + 15).padStart(3, '0')}`,
      name: input.name.trim(),
      description:
        input.description.trim() ||
        `Urban traffic intervention assessment for ${network.cityName}.`,
      interventionSummary:
        input.description.trim() ||
        'Corridor intervention and junction impact evaluation',
      cityId: network.cityId,
      cityName: network.cityName,
      locality: `${network.roads[0]?.locality ?? network.cityName}, ${network.cityName}`,
      regionLabel: `${network.cityName} Core Network`,
      authority: input.authority?.trim() || network.authorityLabel,
      owner: 'Arjun Sharma',
      ownerRole: 'Mobility Planner',
      lastModified: formattedDate,
      status: 'draft',
      reviewStage: 'draft',
      activeScenarioId: modId,
      tags: input.tags.length > 0 ? input.tags : ['Bus Priority', network.cityName],
      collaborators: [
        {
          id: 'col-self',
          name: 'Arjun Sharma',
          initials: 'AS',
          role: 'Lead Planner',
          agency: 'Municipal Planning Cell',
          color: '#38BDF8',
          online: true,
        },
      ],
      checklist: [
        {
          id: `chk-${Date.now()}-1`,
          label: 'Baseline IRC-106 PCU flows verified against field counts',
          agency: 'Planning Cell',
          completed: false,
        },
        {
          id: `chk-${Date.now()}-2`,
          label: 'Spillover impact on adjacent corridors reviewed by Traffic Police',
          agency: 'Traffic Police',
          completed: false,
        },
      ],
      comments: [],
      scenarios: [
        {
          id: baseId,
          name: 'Observed Baseline',
          description: `Baseline weekday traffic state for ${network.cityName}.`,
          isBaseline: true,
          interventions: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: modId,
          name: input.scenarioName.trim() || 'Scenario A: Proposed Intervention',
          description: 'Editable working scenario.',
          isBaseline: false,
          interventions: [],
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        },
      ],
    };

    set((state) => ({
      projects: [newProj, ...state.projects],
      activeProjectId: newProj.id,
      selectedTarget: network.roads[0] ? { type: 'road', id: network.roads[0].id } : null,
      viewMode: 'modified',
      runState: {
        ...DEFAULT_RUN_STATE,
        status: 'idle',
        progress: 0,
        lastRunAt: null,
      },
    }));

    return newProj;
  },

  setActiveScenario: (scenarioId) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === state.activeProjectId ? { ...p, activeScenarioId: scenarioId } : p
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

  addIntervention: (input) => {
    const { activeProjectId } = get();
    const newItem: Intervention = {
      ...input,
      id: `int-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      createdBy: 'Arjun Sharma',
    };

    collaborationClient.broadcastIntervention(activeProjectId, newItem);

    set((state) => ({
      viewMode: 'modified',
      projects: state.projects.map((proj) => {
        if (proj.id !== state.activeProjectId) return proj;
        const targetScenarioId =
          proj.scenarios.find((sc) => sc.id === proj.activeScenarioId && !sc.isBaseline)?.id ??
          proj.scenarios.find((sc) => !sc.isBaseline)?.id ??
          proj.activeScenarioId;

        return {
          ...proj,
          activeScenarioId: targetScenarioId,
          lastModified: formatIndianDate(new Date()),
          status: proj.status === 'completed' ? 'ready' : proj.status,
          scenarios: proj.scenarios.map((sc) => {
            if (sc.id !== targetScenarioId) return sc;
            const filtered = sc.interventions.filter(
              (m) => !(m.targetId === newItem.targetId && m.type === newItem.type)
            );
            return {
              ...sc,
              updatedAt: new Date().toISOString(),
              interventions: [newItem, ...filtered],
            };
          }),
        };
      }),
      runState: {
        ...state.runState,
        status: 'idle',
        progress: 0,
        currentPhase: 'Interventions updated — run simulation to evaluate',
      },
    }));
  },

  removeIntervention: (id) =>
    set((state) => ({
      projects: state.projects.map((proj) => {
        if (proj.id !== state.activeProjectId) return proj;
        return {
          ...proj,
          lastModified: formatIndianDate(new Date()),
          scenarios: proj.scenarios.map((sc) =>
            sc.id === proj.activeScenarioId
              ? {
                  ...sc,
                  interventions: sc.interventions.filter((m) => m.id !== id),
                }
              : sc
          ),
        };
      }),
    })),

  toggleIntervention: (id) =>
    set((state) => ({
      projects: state.projects.map((proj) => {
        if (proj.id !== state.activeProjectId) return proj;
        return {
          ...proj,
          lastModified: formatIndianDate(new Date()),
          scenarios: proj.scenarios.map((sc) =>
            sc.id === proj.activeScenarioId
              ? {
                  ...sc,
                  interventions: sc.interventions.map((m) =>
                    m.id === id ? { ...m, enabled: !m.enabled } : m
                  ),
                }
              : sc
          ),
        };
      }),
    })),

  clearInterventions: () =>
    set((state) => ({
      projects: state.projects.map((proj) => {
        if (proj.id !== state.activeProjectId) return proj;
        return {
          ...proj,
          scenarios: proj.scenarios.map((sc) =>
            sc.id === proj.activeScenarioId && !sc.isBaseline
              ? { ...sc, interventions: [] }
              : sc
          ),
        };
      }),
    })),

  setReviewStage: (stage) =>
    set((state) => ({
      projects: state.projects.map((proj) =>
        proj.id === state.activeProjectId
          ? {
              ...proj,
              reviewStage: stage,
              status:
                stage === 'approved'
                  ? 'completed'
                  : stage === 'draft'
                    ? 'draft'
                    : 'in_progress',
              lastModified: formatIndianDate(new Date()),
            }
          : proj
      ),
    })),

  addReviewComment: (input) => {
    const { activeProjectId } = get();
    const comment: ReviewComment = {
      id: `cmt-${Date.now()}`,
      projectId: activeProjectId,
      targetType: input.targetType,
      targetId: input.targetId,
      targetName: input.targetName,
      authorName: input.authorName,
      authorAgency: input.authorAgency,
      body: input.body.trim(),
      resolved: false,
      createdAt: formatIndianDateTimeIst(new Date()),
    };

    collaborationClient.broadcastComment(activeProjectId, comment);

    set((state) => ({
      projects: state.projects.map((proj) =>
        proj.id === activeProjectId
          ? {
              ...proj,
              lastModified: formatIndianDate(new Date()),
              comments: [comment, ...proj.comments],
            }
          : proj
      ),
    }));
  },

  toggleCommentResolved: (commentId) =>
    set((state) => ({
      projects: state.projects.map((proj) =>
        proj.id === state.activeProjectId
          ? {
              ...proj,
              comments: proj.comments.map((c) =>
                c.id === commentId ? { ...c, resolved: !c.resolved } : c
              ),
            }
          : proj
      ),
    })),

  toggleChecklistItem: (itemId) =>
    set((state) => ({
      projects: state.projects.map((proj) =>
        proj.id === state.activeProjectId
          ? {
              ...proj,
              checklist: proj.checklist.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
          : proj
      ),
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
        currentPhase: 'Ready to evaluate scenario',
        timeOfDayMinutes: 570,
      },
    })),

  toggleDrawingRoad: () =>
    set((state) => ({
      isDrawingRoad: !state.isDrawingRoad,
      isPlacingSignal: false,
      draftRoadPoints: [],
    })),

  addDraftRoadPoint: (coord) =>
    set((state) => {
      const last = state.draftRoadPoints[state.draftRoadPoints.length - 1];
      if (
        last &&
        Math.abs(last[0] - coord[0]) < 1e-6 &&
        Math.abs(last[1] - coord[1]) < 1e-6
      ) {
        return state;
      }
      return {
        draftRoadPoints: [...state.draftRoadPoints, coord],
      };
    }),

  finishDrawingRoad: (cityId) =>
    set((state) => {
      if (state.draftRoadPoints.length < 2) {
        return { isDrawingRoad: false, draftRoadPoints: [] };
      }
      const id = `drawn-road-${Date.now()}`;
      const newRoad: DrawnRoadFeature = {
        type: 'Feature',
        id,
        properties: {
          id,
          cityId,
          name: `Custom Corridor ${state.drawnRoads.length + 1}`,
          speedLimitKmh: 50,
          createdAt: new Date().toISOString(),
        },
        geometry: {
          type: 'LineString',
          coordinates: state.draftRoadPoints,
        },
      };
      const nextDrawnRoads = [...state.drawnRoads, newRoad];
      void persistDrawnRoadToBackend({
        citySlug: cityId,
        name: newRoad.properties.name,
        coordinates: newRoad.geometry.coordinates,
        speedLimitKmh: newRoad.properties.speedLimitKmh,
      });
      return {
        drawnRoads: nextDrawnRoads,
        drawnRoadGraph: buildRoadGraph(nextDrawnRoads),
        isDrawingRoad: false,
        draftRoadPoints: [],
      };
    }),

  cancelDrawingRoad: () =>
    set({
      isDrawingRoad: false,
      draftRoadPoints: [],
    }),

  removeDrawnRoad: (id) =>
    set((state) => {
      const nextDrawnRoads = state.drawnRoads.filter((r) => r.id !== id);
      return {
        drawnRoads: nextDrawnRoads,
        drawnRoadGraph: buildRoadGraph(nextDrawnRoads),
      };
    }),

  togglePlacingSignal: () =>
    set((state) => ({
      isPlacingSignal: !state.isPlacingSignal,
      isDrawingRoad: false,
      draftRoadPoints: [],
    })),

  placeSignalAt: (cityId, coord, nodeId) =>
    set((state) => {
      const existing = state.placedSignals.find((s) => {
        if (s.cityId !== cityId) return false;
        const dx = s.coordinate[0] - coord[0];
        const dy = s.coordinate[1] - coord[1];
        return dx * dx + dy * dy <= 0.00018 * 0.00018;
      });
      if (existing) {
        return {
          placedSignals: state.placedSignals.filter((s) => s.id !== existing.id),
        };
      }
      const newSignal: PlacedSignalFeature = {
        id: `signal-${Date.now()}`,
        cityId,
        nodeId,
        coordinate: coord,
        cycleLengthSec: 16,
        greenSplitSec: 8,
        phaseOffsetSec: (state.placedSignals.length * 4) % 16,
        createdAt: new Date().toISOString(),
      };
      void persistPlacedSignalToBackend({
        citySlug: cityId,
        coordinate: coord,
        cycleLengthSec: newSignal.cycleLengthSec,
        greenSplitSec: newSignal.greenSplitSec,
      });
      return {
        placedSignals: [...state.placedSignals, newSignal],
      };
    }),

  cancelPlacingSignal: () => set({ isPlacingSignal: false }),

  removePlacedSignal: (id) =>
    set((state) => ({
      placedSignals: state.placedSignals.filter((s) => s.id !== id),
    })),

  toggleHeatmap: () =>
    set((state) => ({
      heatmapVisible: !state.heatmapVisible,
    })),

  pushLiveTelemetry: (sample) =>
    set((state) => {
      const now = new Date();
      const timeLabel = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      const nextHistory = [
        ...state.liveTelemetry.history,
        {
          timeLabel,
          avgTripTimeSec: sample.avgTripTimeSec,
          carsOnRoad: sample.carsOnRoad,
          congestionPct: sample.congestionPct,
        },
      ].slice(-20);
      return {
        liveTelemetry: {
          carsOnRoad: sample.carsOnRoad,
          avgTripTimeSec: sample.avgTripTimeSec,
          avgSpeedKmh: sample.avgSpeedKmh,
          congestionPct: sample.congestionPct,
          history: nextHistory,
        },
      };
    }),

  triggerChaosClosure: (availableRoadIds) =>
    set((state) => {
      const openIds = availableRoadIds.filter((id) => !state.closedRoadIds.includes(id));
      if (openIds.length === 0) return state;
      const picked = openIds[Math.floor(Math.random() * openIds.length)]!;
      return {
        closedRoadIds: [...state.closedRoadIds, picked],
      };
    }),

  clearChaosClosures: () => set({ closedRoadIds: [] }),
}));

export function getActiveProject(state: ProjectStoreState): PlanningProject {
  return (
    state.projects.find((p) => p.id === state.activeProjectId) ?? state.projects[0]
  );
}

export function getActiveInterventions(project: PlanningProject): Intervention[] {
  const sc =
    project.scenarios.find((s) => s.id === project.activeScenarioId) ??
    project.scenarios.find((s) => !s.isBaseline) ??
    project.scenarios[0];
  return sc?.interventions ?? [];
}
