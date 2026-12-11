/**
 * Simulation Engine Service Abstraction
 * -------------------------------------
 * Future architecture target:
 *   Rust micro/meso-simulation kernel compiled to WebAssembly (`gridlock-sim-wasm`),
 *   executed inside a dedicated Web Worker to keep the 60fps MapLibre/deck.gl thread non-blocking.
 */

import type {
  CityNetwork,
  ImpactAssessment,
  Intervention,
} from '../types/simulation';
import { evaluateScenarioAssessment } from '../utils/trafficModel';

export interface SimulationEngineConfig {
  engineMode: 'mock-bpr' | 'wasm-worker';
  timeStepSeconds: number;
  convergenceTolerance: number;
  maxIterations: number;
}

export interface ISimulationEngine {
  readonly engineName: string;
  readonly isWasmReady: boolean;
  evaluateAssessment(
    projectId: string,
    scenarioId: string,
    network: CityNetwork,
    interventions: Intervention[],
    timeOfDayMinutes: number
  ): ImpactAssessment;
}

export class MockSimulationEngine implements ISimulationEngine {
  readonly engineName = 'Gridlock IRC-PCU BPR Solver v0.2 (WASM-ready interface)';
  readonly isWasmReady = false;

  evaluateAssessment(
    projectId: string,
    scenarioId: string,
    network: CityNetwork,
    interventions: Intervention[],
    timeOfDayMinutes: number
  ): ImpactAssessment {
    return evaluateScenarioAssessment(
      projectId,
      scenarioId,
      network,
      interventions,
      timeOfDayMinutes
    );
  }
}

export const simulationEngine: ISimulationEngine = new MockSimulationEngine();

export const SIMULATION_PHASES = [
  { threshold: 0, label: 'Loading OSM road graph & Indian modal splits' },
  { threshold: 22, label: 'Applying carriageway, footpath & junction interventions' },
  { threshold: 48, label: 'Solving IRC-106 PCU equilibrium (AM/PM IST peaks)' },
  { threshold: 76, label: 'Evaluating bus priority, 2W/auto & spillover queues' },
  { threshold: 94, label: 'Compiling corridor LOS & decision impact report' },
] as const;
