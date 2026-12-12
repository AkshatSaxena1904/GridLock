import type { FastifyInstance } from 'fastify';
import {
  handleDatabaseHealthCheck,
  handleHealthCheck,
} from '../../controllers/health.controller.js';

/**
 * Workstream 1: Backend Foundation & Integration
 * Mounted at /api/v1/health
 */
export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', handleHealthCheck);
  app.get('/db', handleDatabaseHealthCheck);
}
