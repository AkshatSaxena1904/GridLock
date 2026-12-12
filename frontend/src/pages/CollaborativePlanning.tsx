import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Crosshair,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { clsx } from 'clsx';
import { CITY_NETWORKS } from '../data/cities';
import { getActiveProject, useProjectStore } from '../store/useProjectStore';
import type { ReviewStage } from '../types/project';
import { formatReviewStage } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const PIPELINE_STAGES: { id: ReviewStage; label: string }[] = [
  { id: 'draft', label: 'Draft' },
  { id: 'technical_review', label: 'Technical' },
  { id: 'authority_review', label: 'Authority' },
  { id: 'approved', label: 'Approved' },
];

export const CollaborativePlanning: React.FC = () => {
  const activeProject = useProjectStore(getActiveProject);
  const setReviewStage = useProjectStore((s) => s.setReviewStage);
  const addReviewComment = useProjectStore((s) => s.addReviewComment);
  const toggleCommentResolved = useProjectStore((s) => s.toggleCommentResolved);
  const toggleChecklistItem = useProjectStore((s) => s.toggleChecklistItem);
  const selectTarget = useProjectStore((s) => s.selectTarget);

  const network =
    CITY_NETWORKS[activeProject.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];

  const [commentBody, setCommentBody] = useState('');
  const [selectedPin, setSelectedPin] = useState('scenario');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentBody.trim()) return;

    let targetType: 'road' | 'intersection' | 'scenario' = 'scenario';
    let targetId: string | undefined;
    let targetName = 'Overall Scenario';

    if (selectedPin.startsWith('road:')) {
      const id = selectedPin.slice(5);
      const road = network.roads.find((r) => r.id === id);
      if (road) {
        targetType = 'road';
        targetId = road.id;
        targetName = road.name;
      }
    } else if (selectedPin.startsWith('int:')) {
      const id = selectedPin.slice(4);
      const node = network.intersections.find((i) => i.id === id);
      if (node) {
        targetType = 'intersection';
        targetId = node.id;
        targetName = node.name;
      }
    }

    addReviewComment({
      targetType,
      targetId,
      targetName,
      authorName: 'Planner',
      authorAgency: activeProject.authority,
      body: commentBody,
    });
    setCommentBody('');
  };

  const stageMeta = formatReviewStage(activeProject.reviewStage);
  const completedChecks = activeProject.checklist.filter((c) => c.completed).length;

  return (
    <div className="p-panel space-y-4">
      {/* Stage pipeline */}
      <section className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-text-primary">Approval Stage</span>
          <span style={{ color: stageMeta.color }}>{stageMeta.label}</span>
        </div>

        <div className="grid grid-cols-2 gap-gap">
          {PIPELINE_STAGES.map((step) => {
            const isCurrent = activeProject.reviewStage === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setReviewStage(step.id)}
                className={clsx(
                  'px-2.5 py-2 rounded-control border text-left text-xs transition-colors cursor-pointer',
                  isCurrent
                    ? 'bg-accent/12 border-border-strong text-accent font-medium'
                    : 'bg-bg-surface/70 border-border-subtle text-text-secondary hover:text-text-primary'
                )}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        <Button
          variant="primary"
          size="xs"
          fullWidth
          leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
          onClick={() => setReviewStage('approved')}
        >
          Approve Scenario
        </Button>
      </section>

      {/* Sign-off checklist */}
      <section className="space-y-2 pt-2 border-t border-border-subtle">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-text-primary">Sign-off Checklist</span>
          <span className="text-accent tabular-nums">
            {completedChecks}/{activeProject.checklist.length}
          </span>
        </div>

        <div className="space-y-1.5">
          {activeProject.checklist.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleChecklistItem(item.id)}
              className="w-full p-2.5 rounded-control bg-bg-surface/70 border border-border-subtle hover:border-border-strong text-left flex items-start gap-2 transition-colors cursor-pointer"
            >
              {item.completed ? (
                <CheckCircle2 className="w-4 h-4 text-flow-free shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <div
                  className={clsx(
                    'text-xs leading-snug',
                    item.completed ? 'text-text-secondary line-through' : 'text-text-primary'
                  )}
                >
                  {item.label}
                </div>
                <div className="text-[11px] text-text-muted mt-0.5">{item.agency}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Review notes */}
      <section className="space-y-2.5 pt-2 border-t border-border-subtle">
        <div className="text-xs font-medium text-text-primary">
          Review Notes ({activeProject.comments.length})
        </div>

        <form onSubmit={handleAddComment} className="space-y-2">
          <select
            value={selectedPin}
            onChange={(e) => setSelectedPin(e.target.value)}
            className="w-full h-8 px-2.5 bg-bg-main/80 border border-border-subtle rounded-control text-xs text-text-primary"
          >
            <option value="scenario">Overall Scenario</option>
            {network.roads.map((r) => (
              <option key={r.id} value={`road:${r.id}`}>
                {r.name}
              </option>
            ))}
            {network.intersections.map((i) => (
              <option key={i.id} value={`int:${i.id}`}>
                {i.name}
              </option>
            ))}
          </select>

          <textarea
            rows={2}
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            placeholder="Add review note..."
            className="w-full p-2.5 bg-bg-main/80 border border-border-subtle rounded-control text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent resize-none"
          />

          <Button
            type="submit"
            variant="secondary"
            size="xs"
            fullWidth
            disabled={!commentBody.trim()}
            leftIcon={<Send className="w-3.5 h-3.5" />}
          >
            Post Note
          </Button>
        </form>

        <div className="space-y-2">
          {activeProject.comments.map((comment) => (
            <div
              key={comment.id}
              className={clsx(
                'p-card rounded-control border space-y-2',
                comment.resolved
                  ? 'bg-bg-main/50 border-border-subtle opacity-65'
                  : 'bg-bg-surface/80 border-border-subtle'
              )}
            >
              <div className="flex items-center justify-between gap-gap">
                <Badge tone="neutral">{comment.authorAgency}</Badge>
                <button
                  type="button"
                  onClick={() => toggleCommentResolved(comment.id)}
                  className="inline-flex items-center gap-1 text-[11px] text-text-secondary hover:text-text-primary cursor-pointer"
                >
                  {comment.resolved ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-flow-free" />
                      Resolved
                    </>
                  ) : (
                    <>
                      <Circle className="w-3.5 h-3.5" />
                      Resolve
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-text-primary leading-relaxed">{comment.body}</p>
              {comment.targetId &&
                (comment.targetType === 'road' || comment.targetType === 'intersection') && (
                  <button
                    type="button"
                    onClick={() =>
                      selectTarget({
                        type: comment.targetType as 'road' | 'intersection',
                        id: comment.targetId!,
                      })
                    }
                    className="inline-flex items-center gap-1 text-[11px] text-accent hover:underline cursor-pointer"
                  >
                    <Crosshair className="w-3 h-3" />
                    {comment.targetName}
                  </button>
                )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
