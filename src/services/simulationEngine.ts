/**
 * Simulation Engine Service Abstraction
 * -------------------------------------
 * Future architecture target:
 *   Rust micro/meso-simulation kernel compiled to WebAssembly (`gridlock-sim-wasm`),
 *   executed inside a dedicated Web Worker to keep the 60fps MapLibre/deck.gl thread non-blocking.
 *
 * Currently backed by the deterministic client-side BPR mock solver in `src/utils/trafficModel.ts`.
 */

import type { CityNetwork, ScenarioModification } from '../types/simulation';
import type { ComputedRoadState, TrafficMetrics } from '../types/traffic';
import { computeNetworkState } from '../utils/trafficModel';

export interface SimulationEngineConfig {
  engineMode: 'mock-bpr' | 'wasm-worker';
  timeStepSeconds: number;
  convergenceTolerance: number;
  maxIterations: number;
}

export interface SimulationProgressEvent {
  progress: number;
  phase: string;
  timeOfDayMinutes: number;
}

export interface SimulationRunOutput {
  roadStates: Record<string, ComputedRoadState>;
  metrics: TrafficMetrics;
  elapsedMs: number;
}

export interface ISimulationEngine {
  readonly engineName: string;
  readonly isWasmReady: boolean;
  evaluateSnapshot(
    network: CityNetwork,
    modifications: ScenarioModification[],
    timeOfDayMinutes: number,
    applyModifications: boolean
  ): SimulationRunOutput;
}

export class MockSimulationEngine implements ISimulationEngine {
  readonly engineName = 'Gridlock Mock BPR Solver v0.1 (WASM-ready interface)';
  readonly isWasmReady = false;

  evaluateSnapshot(
    network: CityNetwork,
    modifications: ScenarioModification[],
    timeOfDayMinutes: number,
    applyModifications: boolean
  ): SimulationRunOutput {
    const start = performance.now();
    const { roadStates, metrics } = computeNetworkState(
      network,
      modifications,
      timeOfDayMinutes,
      applyModifications
    );
    return {
      roadStates,
      metrics,
      elapsedMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}

export const simulationEngine: ISimulationEngine = new MockSimulationEngine();

export const SIMULATION_PHASES = [
  { threshold: 0, label: 'Indexing OSM road topology & turn restrictions' },
  { threshold: 22, label: 'Applying scenario corridor & signal mutations' },
  { threshold: 48, label: 'Running user-equilibrium flow assignment (AM/PM)' },
  { threshold: 76, label: 'Evaluating transit priority & spillover queues' },
  { threshold: 94, label: 'Aggregating corridor telemetry & delta metrics' },
] as const;
