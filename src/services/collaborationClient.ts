/**
 * Real-Time Collaboration & B2G Review Client Abstraction
 * -------------------------------------------------------
 * Future architecture target:
 *   Yjs CRDT document synced via WebSockets (`y-websocket` + Fastify collaboration gateway)
 *   for conflict-free concurrent scenario editing, review threads, and agency sign-offs.
 */

import type { CollaboratorPresence, ReviewComment } from '../types/project';
import type { Intervention } from '../types/simulation';

export type ConnectionState = 'disconnected' | 'local-preview' | 'connected';

export interface ICollaborationClient {
  getConnectionState(): ConnectionState;
  getRoomId(projectId: string): string;
  broadcastIntervention(projectId: string, intervention: Intervention): void;
  broadcastComment(projectId: string, comment: ReviewComment): void;
  getCollaborators(projectId: string): CollaboratorPresence[];
}

class LocalCollaborationStub implements ICollaborationClient {
  getConnectionState(): ConnectionState {
    return 'local-preview';
  }

  getRoomId(projectId: string): string {
    return `yjs://gridlock-b2g/${projectId}`;
  }

  broadcastIntervention(_projectId: string, _intervention: Intervention): void {
    // Future: write to Y.Array('interventions')
  }

  broadcastComment(_projectId: string, _comment: ReviewComment): void {
    // Future: write to Y.Array('reviewComments')
  }

  getCollaborators(_projectId: string): CollaboratorPresence[] {
    return [];
  }
}

export const collaborationClient: ICollaborationClient = new LocalCollaborationStub();
