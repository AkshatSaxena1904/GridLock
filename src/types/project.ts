import type { Scenario, SimulationStatus } from './simulation';

export type ReviewStage =
  | 'draft'
  | 'technical_review'
  | 'authority_review'
  | 'approved'
  | 'revision_requested';

export interface CollaboratorPresence {
  id: string;
  name: string;
  initials: string;
  role: string;
  agency: string;
  color: string;
  online: boolean;
  selectedTargetId?: string;
}

export interface ReviewComment {
  id: string;
  projectId: string;
  scenarioId?: string;
  targetType: 'road' | 'intersection' | 'scenario';
  targetId?: string;
  targetName: string;
  authorName: string;
  authorAgency: string;
  body: string;
  resolved: boolean;
  createdAt: string; // e.g., "11 Dec 2026, 15:20 IST"
}

export interface ReviewChecklistItem {
  id: string;
  label: string;
  agency: string;
  completed: boolean;
}

export interface PlanningProject {
  id: string;
  code: string;
  name: string;
  description: string;
  interventionSummary: string;
  cityId: string;
  cityName: string;
  locality: string;
  regionLabel: string;
  authority: string;
  owner: string;
  ownerRole: string;
  lastModified: string; // DD MMM YYYY
  status: SimulationStatus;
  reviewStage: ReviewStage;
  activeScenarioId: string;
  scenarios: Scenario[];
  collaborators: CollaboratorPresence[];
  comments: ReviewComment[];
  checklist: ReviewChecklistItem[];
  tags: string[];
}
