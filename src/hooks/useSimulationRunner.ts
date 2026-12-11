import { useEffect, useRef, useCallback } from 'react';
import { SIMULATION_PHASES } from '../services/simulationEngine';
import { useScenarioStore } from '../store/useScenarioStore';

/**
 * Manages the simulated traffic engine run loop (progress, time-of-day sweep, pause/resume/reset).
 * Keeps timing orchestration decoupled from UI presentation components.
 */
export function useSimulationRunner() {
  const runState = useScenarioStore((s) => s.runState);
  const setRunState = useScenarioStore((s) => s.setRunState);
  const setViewMode = useScenarioStore((s) => s.setViewMode);
  const activeSimulationId = useScenarioStore((s) => s.activeSimulationId);
  const intervalRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startSimulation = useCallback(() => {
    const current = useScenarioStore.getState().runState;
    const startingProgress = current.status === 'paused' ? current.progress : 0;
    const startTimeMinutes = current.status === 'paused' ? current.timeOfDayMinutes : 360;

    setViewMode('modified');
    setRunState({
      status: 'running',
      progress: startingProgress,
      timeOfDayMinutes: startTimeMinutes,
      currentPhase: SIMULATION_PHASES[0].label,
    });
  }, [setRunState, setViewMode]);

  const pauseSimulation = useCallback(() => {
    clearTimer();
    setRunState({
      status: 'paused',
      currentPhase: 'Simulation paused',
    });
  }, [clearTimer, setRunState]);

  const resetSimulation = useCallback(() => {
    clearTimer();
    useScenarioStore.getState().resetSimulationRun();
  }, [clearTimer]);

  useEffect(() => {
    if (runState.status !== 'running') {
      clearTimer();
      return;
    }

    const startWall = performance.now();
    intervalRef.current = window.setInterval(() => {
      const state = useScenarioStore.getState();
      const nextProgress = Math.min(100, state.runState.progress + 2.5);
      // Sweep 06:00 (360) -> 22:00 (1320) over the progress range
      const nextTime = Math.round(360 + (nextProgress / 100) * 960);

      let phaseLabel: string = SIMULATION_PHASES[0].label;
      for (const p of SIMULATION_PHASES) {
        if (nextProgress >= p.threshold) {
          phaseLabel = p.label;
        }
      }

      if (nextProgress >= 100) {
        clearTimer();
        const elapsed = Math.round(performance.now() - startWall);
        const now = new Date();
        const stamp = `Today, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        // Mark simulation completed in store
        useScenarioStore.setState((prev) => ({
          simulations: prev.simulations.map((sim) =>
            sim.id === activeSimulationId
              ? { ...sim, status: 'completed', lastModified: 'Just now' }
              : sim
          ),
          runState: {
            ...prev.runState,
            status: 'completed',
            progress: 100,
            timeOfDayMinutes: 510, // settle back to AM Peak 08:30 for clearest map inspection
            currentPhase: 'Equilibrium converged — analytics ready',
            lastRunAt: stamp,
            elapsedMs: elapsed,
          },
        }));
      } else {
        setRunState({
          progress: nextProgress,
          timeOfDayMinutes: nextTime,
          currentPhase: phaseLabel,
        });
      }
    }, 90);

    return clearTimer;
  }, [runState.status, activeSimulationId, clearTimer, setRunState]);

  return {
    runState,
    startSimulation,
    pauseSimulation,
    resetSimulation,
  };
}
