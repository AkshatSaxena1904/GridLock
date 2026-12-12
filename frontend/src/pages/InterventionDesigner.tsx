import React from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { useComputedAssessment } from '../hooks/useComputedAssessment';
import { formatInrCrore } from '../utils/formatters';
import { TargetInspector } from '../components/interventions/TargetInspector';
import { InterventionForm } from '../components/interventions/InterventionForm';
import { InterventionCard } from '../components/interventions/InterventionCard';
import { SimulationControls } from '../components/interventions/SimulationControls';

export const InterventionDesigner: React.FC = () => {
  const setActiveScenario = useProjectStore((s) => s.setActiveScenario);
  const selectedTarget = useProjectStore((s) => s.selectedTarget);
  const selectTarget = useProjectStore((s) => s.selectTarget);
  const viewMode = useProjectStore((s) => s.viewMode);
  const toggleIntervention = useProjectStore((s) => s.toggleIntervention);
  const removeIntervention = useProjectStore((s) => s.removeIntervention);
  const clearInterventions = useProjectStore((s) => s.clearInterventions);

  const { project, network, interventions, assessment } = useComputedAssessment();

  const activeFlows =
    viewMode === 'baseline' ? assessment.baselineFlows : assessment.modifiedFlows;
  const activeMetrics =
    viewMode === 'baseline' ? assessment.baselineMetrics : assessment.modifiedMetrics;

  return (
    <div className="p-panel space-y-4">
      <SimulationControls metrics={activeMetrics} baselineMetrics={assessment.baselineMetrics} />

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-text-primary">
          Scenario
        </label>
        <select
          value={project.activeScenarioId}
          onChange={(e) => setActiveScenario(e.target.value)}
          className="w-full h-8 px-2.5 bg-bg-main/80 border border-border-subtle rounded-control text-xs text-text-primary focus:outline-none focus:border-accent cursor-pointer"
        >
          {project.scenarios
            .filter((s) => !s.isBaseline)
            .map((sc) => (
              <option key={sc.id} value={sc.id} className="bg-bg-surface">
                {sc.name}
              </option>
            ))}
        </select>
      </div>

      <TargetInspector
        network={network}
        flows={activeFlows}
        selectedTarget={selectedTarget}
        isBaselineView={viewMode === 'baseline'}
      />

      <InterventionForm network={network} selectedTarget={selectedTarget} />

      <section className="space-y-2 pt-2 border-t border-border-subtle">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-text-primary">
            Active interventions ({interventions.length})
          </span>
          <div className="flex items-center gap-2.5">
            {interventions.length > 0 && (
              <span className="text-[11px] text-text-secondary tabular-nums">
                {formatInrCrore(assessment.estimatedCapexInrCrore)}
              </span>
            )}
            {interventions.length > 0 && (
              <button
                type="button"
                onClick={clearInterventions}
                className="text-[11px] text-text-secondary hover:text-flow-congested transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {interventions.length === 0 ? (
          <div className="p-card rounded-control bg-bg-surface/60 border border-dashed border-border-subtle text-center text-[11px] text-text-muted">
            Select a road or junction and apply an intervention above.
          </div>
        ) : (
          <div className="space-y-2">
            {interventions.map((item) => (
              <InterventionCard
                key={item.id}
                intervention={item}
                onToggle={toggleIntervention}
                onRemove={removeIntervention}
                onFocusTarget={selectTarget}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
