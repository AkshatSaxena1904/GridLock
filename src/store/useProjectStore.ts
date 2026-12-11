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

export interface SelectedTarget {
  type: 'road' | 'intersection';
  id: string;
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
