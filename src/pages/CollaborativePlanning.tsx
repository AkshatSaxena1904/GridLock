import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Crosshair,
  MessageSquare,
  Send,
  ShieldCheck,
  Users,
  AlertCircle,
} from 'lucide-react';
import { clsx } from 'clsx';
import { CITY_NETWORKS } from '../data/cities';
import { useAppStore } from '../store/useAppStore';
import { getActiveProject, useProjectStore } from '../store/useProjectStore';
import type { ReviewStage } from '../types/project';
import { formatReviewStage } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const PIPELINE_STAGES: { id: ReviewStage; label: string; subtitle: string }[] = [
  { id: 'draft', label: 'Draft', subtitle: 'Scenario authoring' },
  { id: 'technical_review', label: 'Technical review', subtitle: 'IRC-106 & traffic audit' },
  { id: 'authority_review', label: 'Authority review', subtitle: 'Police & municipal sign-off' },
  { id: 'approved', label: 'Approved', subtitle: 'Cleared for trial / DPR' },
];

export const CollaborativePlanning: React.FC = () => {
  const setActivePage = useAppStore((s) => s.setActivePage);
  const activeProject = useProjectStore(getActiveProject);
  const setReviewStage = useProjectStore((s) => s.setReviewStage);
  const addReviewComment = useProjectStore((s) => s.addReviewComment);
  const toggleCommentResolved = useProjectStore((s) => s.toggleCommentResolved);
  const toggleChecklistItem = useProjectStore((s) => s.toggleChecklistItem);
  const selectTarget = useProjectStore((s) => s.selectTarget);

  const network =
    CITY_NETWORKS[activeProject.cityId] ?? CITY_NETWORKS['hyderabad-hitec'];

  const [commentBody, setCommentBody] = useState('');
  const [selectedAgency, setSelectedAgency] = useState('HMDA Planning Cell');
  const [selectedPin, setSelectedPin] = useState('scenario');
  const [filterMode, setFilterMode] = useState<'all' | 'open' | 'resolved'>('all');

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
      authorName: 'Arjun Sharma',
      authorAgency: selectedAgency,
      body: commentBody,
    });
    setCommentBody('');
  };

  const filteredComments = activeProject.comments.filter((c) => {
    if (filterMode === 'open') return !c.resolved;
    if (filterMode === 'resolved') return c.resolved;
    return true;
  });

  const stageMeta = formatReviewStage(activeProject.reviewStage);
  const completedChecks = activeProject.checklist.filter((c) => c.completed).length;

  return (
    <div className="h-full overflow-y-auto bg-[#0B1016]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-7 space-y-7">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#253341]/80">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#91A0AF]">
              <span className="font-mono text-[#38BDF8]">{activeProject.code}</span>
              <span className="text-[#253341]">·</span>
              <span>{activeProject.authority}</span>
            </div>
            <h1 className="text-[20px] sm:text-[22px] font-semibold text-[#E7EDF4] tracking-[-0.015em]">
              Collaborative Planning &amp; Review — {activeProject.name}
            </h1>
            <p className="text-[13px] text-[#91A0AF]">
              Coordinate inter-agency engineering comments, spatial review pins, and sign-off gates.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<AlertCircle className="w-3.5 h-3.5 text-[#F59E0B]" />}
              onClick={() => setReviewStage('revision_requested')}
            >
              Request Revision
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
              onClick={() => setReviewStage('approved')}
            >
              Approve Scenario
            </Button>
          </div>
        </div>

        {/* Review Stage Pipeline */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-[#E7EDF4]">Approval workflow</h2>
            <span className="inline-flex items-center gap-1.5 text-[12px]">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: stageMeta.color }}
              />
              <span style={{ color: stageMeta.color }}>{stageMeta.label}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PIPELINE_STAGES.map((step, idx) => {
              const isCurrent = activeProject.reviewStage === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setReviewStage(step.id)}
                  className={clsx(
                    'p-3.5 rounded-[6px] border text-left transition-colors cursor-pointer',
                    isCurrent
                      ? 'bg-[#182330] border-[#38BDF8]'
                      : 'bg-[#121B25] border-[#253341] hover:border-[#34475B]'
                  )}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#738496]">
                    <span>STAGE 0{idx + 1}</span>
                    {isCurrent && <span className="text-[#38BDF8]">ACTIVE</span>}
                  </div>
                  <div className="text-[13px] font-medium text-[#E7EDF4] mt-1">
                    {step.label}
                  </div>
                  <div className="text-[11px] text-[#91A0AF] mt-0.5">{step.subtitle}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Two-column Review Workspace: Comments (left) & Checklist + Stakeholders (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 cols: Spatially Anchored Review Comments */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#38BDF8]" />
                <h2 className="text-[14px] font-semibold text-[#E7EDF4]">
                  Corridor &amp; junction review notes ({activeProject.comments.length})
                </h2>
              </div>
              <div className="flex items-center bg-[#0D141C] border border-[#253341] rounded-[5px] p-0.5 text-[11px]">
                {(['all', 'open', 'resolved'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterMode(tab)}
                    className={clsx(
                      'px-2.5 py-1 rounded-sm capitalize transition-colors cursor-pointer',
                      filterMode === tab
                        ? 'bg-[#182330] text-[#E7EDF4]'
                        : 'text-[#91A0AF] hover:text-[#E7EDF4]'
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* New comment composer */}
            <form
              onSubmit={handleAddComment}
              className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-[#91A0AF] mb-1">
                    Pin note to road or junction
                  </label>
                  <select
                    value={selectedPin}
                    onChange={(e) => setSelectedPin(e.target.value)}
                    className="w-full h-8 px-2.5 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4]"
                  >
                    <option value="scenario">Overall Scenario</option>
                    <optgroup label="Corridors">
                      {network.roads.map((r) => (
                        <option key={r.id} value={`road:${r.id}`}>
                          {r.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Junctions">
                      {network.intersections.map((i) => (
                        <option key={i.id} value={`int:${i.id}`}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#91A0AF] mb-1">
                    Reviewing department / agency
                  </label>
                  <select
                    value={selectedAgency}
                    onChange={(e) => setSelectedAgency(e.target.value)}
                    className="w-full h-8 px-2.5 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4]"
                  >
                    <option value="HMDA Planning Cell">HMDA Planning Cell</option>
                    <option value="GHMC Traffic Engineering">GHMC Traffic Engineering</option>
                    <option value="Cyberabad Traffic Police">Cyberabad Traffic Police</option>
                    <option value="TGSRTC Operations">TGSRTC Operations</option>
                    <option value="Transport Consultant">Transport Consultant</option>
                  </select>
                </div>
              </div>

              <textarea
                rows={2}
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                placeholder="Add technical observation, enforcement requirement, or junction geometry feedback..."
                className="w-full p-2.5 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] placeholder-[#5F7184] focus:outline-none focus:border-[#38BDF8] resize-none"
              />

              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={!commentBody.trim()}
                  leftIcon={<Send className="w-3.5 h-3.5" />}
                >
                  Post Review Note
                </Button>
              </div>
            </form>

            {/* Comment threads */}
            <div className="space-y-2.5">
              {filteredComments.length === 0 ? (
                <div className="p-6 rounded-[6px] bg-[#0D141C] border border-dashed border-[#253341] text-center text-xs text-[#738496]">
                  No review notes matching this filter.
                </div>
              ) : (
                filteredComments.map((comment) => (
                  <div
                    key={comment.id}
                    className={clsx(
                      'p-4 rounded-[6px] border space-y-2.5 transition-colors',
                      comment.resolved
                        ? 'bg-[#0D141C] border-[#253341]/60 opacity-75'
                        : 'bg-[#121B25] border-[#253341]'
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-medium text-[#E7EDF4]">
                          {comment.authorName}
                        </span>
                        <Badge tone="neutral">{comment.authorAgency}</Badge>
                        <span className="font-mono text-[11px] text-[#738496]">
                          {comment.createdAt}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCommentResolved(comment.id)}
                        className="inline-flex items-center gap-1 text-[11px] text-[#91A0AF] hover:text-[#E7EDF4] cursor-pointer"
                      >
                        {comment.resolved ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                            Resolved
                          </>
                        ) : (
                          <>
                            <Circle className="w-3.5 h-3.5" />
                            Mark resolved
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[13px] text-[#C2CEDB] leading-relaxed">
                      {comment.body}
                    </p>

                    <div className="pt-1 flex items-center justify-between">
                      {comment.targetId &&
                      (comment.targetType === 'road' ||
                        comment.targetType === 'intersection') ? (
                        <button
                          type="button"
                          onClick={() => {
                            selectTarget({
                              type: comment.targetType as 'road' | 'intersection',
                              id: comment.targetId!,
                            });
                            setActivePage('interventions');
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] text-[#38BDF8] hover:underline cursor-pointer"
                        >
                          <Crosshair className="w-3 h-3" />
                          Inspect {comment.targetName} on map
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#738496]">
                          Pinned to: {comment.targetName}
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right col: Sign-off Checklist & Reviewers */}
          <div className="space-y-5">
            <section className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
                  Inter-agency sign-off checklist
                </h3>
                <span className="font-mono text-[11px] text-[#38BDF8] tabular-nums">
                  {completedChecks}/{activeProject.checklist.length}
                </span>
              </div>

              <div className="space-y-2">
                {activeProject.checklist.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklistItem(item.id)}
                    className="w-full p-2.5 rounded-[5px] bg-[#0B1016] border border-[#253341]/80 hover:border-[#34475B] text-left flex items-start gap-2.5 transition-colors cursor-pointer"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#5F7184] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={clsx(
                          'text-[12px] leading-snug',
                          item.completed
                            ? 'text-[#91A0AF] line-through'
                            : 'text-[#E7EDF4]'
                        )}
                      >
                        {item.label}
                      </div>
                      <div className="text-[10px] font-mono text-[#738496] mt-1">
                        {item.agency}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341] space-y-3">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#E7EDF4]">
                <Users className="w-4 h-4 text-[#38BDF8]" />
                <span>Stakeholders &amp; reviewers</span>
              </div>
              <div className="divide-y divide-[#253341]/60">
                {activeProject.collaborators.map((collab) => (
                  <div
                    key={collab.id}
                    className="py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 border"
                        style={{
                          backgroundColor: `${collab.color}18`,
                          color: collab.color,
                          borderColor: `${collab.color}55`,
                        }}
                      >
                        {collab.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[12px] font-medium text-[#E7EDF4] truncate">
                          {collab.name}
                        </div>
                        <div className="text-[11px] text-[#91A0AF] truncate">
                          {collab.role} · {collab.agency}
                        </div>
                      </div>
                    </div>
                    <span
                      className={clsx(
                        'w-2 h-2 rounded-full shrink-0',
                        collab.online ? 'bg-[#22C55E]' : 'bg-[#5F7184]'
                      )}
                      title={collab.online ? 'Online' : 'Offline'}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
