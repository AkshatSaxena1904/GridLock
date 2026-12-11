import { useMemo } from 'react';
import { CITY_NETWORKS } from '../data/cities';
import { simulationEngine } from '../services/simulationEngine';
import {
  getActiveInterventions,
  getActiveProject,
  useProjectStore,
} from '../store/useProjectStore';

/**
 * Shared hook routing all simulation & impact calculations through `simulationEngine`.
 * Eliminates duplicated `computeNetworkState` calls across workspace and impact views.
 */
export function useComputedAssessment() {
  const activeProject = useProjectStore(getActiveProject);
  const timeOfDayMinutes = useProjectStore((s) => s.runState.timeOfDayMinutes);

  const network =
    CITY_NETWORKS[activeProject.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];
  const interventions = getActiveInterventions(activeProject);

  const assessment = useMemo(
    () =>
      simulationEngine.evaluateAssessment(
        activeProject.id,
        activeProject.activeScenarioId,
        network,
        interventions,
        timeOfDayMinutes
      ),
    [
      activeProject.id,
      activeProject.activeScenarioId,
      network,
      interventions,
      timeOfDayMinutes,
    ]
  );

  return {
    project: activeProject,
    network,
    interventions,
    assessment,
  };
}
