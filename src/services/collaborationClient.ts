/**
 * Real-Time Collaboration Client Abstraction
 * ------------------------------------------
 * Future architecture target:
 *   Yjs CRDT document synced via WebSockets (`y-websocket` + Fastify collaboration gateway)
 *   for conflict-free concurrent scenario editing and cursor/selection presence.
 *
 * Currently returns local mock presence state without establishing network sockets.
 */

import type { CollaboratorPresence, ScenarioModification } from '../types/simulation';

export type ConnectionState = 'disconnected' | 'local-preview' | 'connected';

export interface CollaborationEvent {
  type: 'modification_added' | 'modification_removed' | 'presence_updated';
  actorName: string;
  timestamp: string;
  payload?: ScenarioModification;
}

export interface ICollaborationClient {
  getConnectionState(): ConnectionState;
  getRoomId(simulationId: string): string;
  broadcastModification(simulationId: string, mod: ScenarioModification): void;
  getCollaborators(simulationId: string): CollaboratorPresence[];
}

class LocalCollaborationStub implements ICollaborationClient {
  getConnectionState(): ConnectionState {
    return 'local-preview';
  }

  getRoomId(simulationId: string): string {
    return `yjs://gridlock-room/${simulationId}`;
  }

  broadcastModification(_simulationId: string, _mod: ScenarioModification): void {
    // No-op in frontend prototype; will write to Y.Array('modifications') when Yjs is wired.
  }

  getCollaborators(_simulationId: string): CollaboratorPresence[] {
    return [];
  }
}

export const collaborationClient: ICollaborationClient = new LocalCollaborationStub();
