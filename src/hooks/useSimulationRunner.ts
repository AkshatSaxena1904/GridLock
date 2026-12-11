import { useEffect, useRef, useCallback } from 'react';
import { SIMULATION_PHASES } from '../services/simulationEngine';
import { useProjectStore } from '../store/useProjectStore';
import { formatIndianDate, formatIndianDateTimeIst } from '../utils/formatters';

/**
 * Manages the simulated traffic engine run loop (progress, IST time-of-day sweep, pause/resume/reset).
 */
export function useSimulationRunner() {
  const runState = useProjectStore((s) => s.runState);
  const setRunState = useProjectStore((s) => s.setRunState);
  const setViewMode = useProjectStore((s) => s.setViewMode);
  const activeProjectId = useProjectStore((s) => s.activeProjectId);
  const intervalRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startSimulation = useCallback(() => {
    const current = useProjectStore.getState().runState;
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
    useProjectStore.getState().resetSimulationRun();
  }, [clearTimer]);

  useEffect(() => {
    if (runState.status !== 'running') {
      clearTimer();
      return;
    }

    const startWall = performance.now();
    intervalRef.current = window.setInterval(() => {
      const state = useProjectStore.getState();
      const nextProgress = Math.min(100, state.runState.progress + 2.5);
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

        useProjectStore.setState((prev) => ({
          projects: prev.projects.map((p) =>
            p.id === activeProjectId
              ? { ...p, status: 'completed', lastModified: formatIndianDate(now) }
              : p
          ),
          runState: {
            ...prev.runState,
            status: 'completed',
            progress: 100,
            timeOfDayMinutes: 570, // 09:30 AM IST peak
            currentPhase: 'Equilibrium converged — impact assessment ready',
            lastRunAt: formatIndianDateTimeIst(now),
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
  }, [runState.status, activeProjectId, clearTimer, setRunState]);

  return {
    runState,
    startSimulation,
    pauseSimulation,
    resetSimulation,
  };
}
