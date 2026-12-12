import type { FastifyInstance } from 'fastify';
import {
  paginationQuerySchema,
  parseOrThrow,
  uuidParamSchema,
} from '../../schemas/common.js';
import {
  createInterventionBodySchema,
  createProjectBodySchema,
  createScenarioBodySchema,
} from '../../schemas/planning.schema.js';
import { NotImplementedError } from '../../utils/errors.js';

/**
 * Workstream 3: Projects, Scenarios & Interventions
 * Mounted at /api/v1/projects
 */
export async function projectsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    parseOrThrow(paginationQuerySchema, request.query);
    throw new NotImplementedError(
      'GET /api/v1/projects',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });

  app.get('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/projects/:id',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });

  app.post('/', async (request) => {
    parseOrThrow(createProjectBodySchema, request.body);
    throw new NotImplementedError(
      'POST /api/v1/projects',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });
}

/**
 * Workstream 3: Projects, Scenarios & Interventions
 * Mounted at /api/v1/scenarios
 */
export async function scenariosRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    parseOrThrow(paginationQuerySchema, request.query);
    throw new NotImplementedError(
      'GET /api/v1/scenarios',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });

  app.post('/', async (request) => {
    parseOrThrow(createScenarioBodySchema, request.body);
    throw new NotImplementedError(
      'POST /api/v1/scenarios',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });

  app.get('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/scenarios/:id',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });
}

/**
 * Workstream 3: Projects, Scenarios & Interventions
 * Mounted at /api/v1/interventions
 */
export async function interventionsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    parseOrThrow(paginationQuerySchema, request.query);
    throw new NotImplementedError(
      'GET /api/v1/interventions',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });

  app.post('/', async (request) => {
    parseOrThrow(createInterventionBodySchema, request.body);
    throw new NotImplementedError(
      'POST /api/v1/interventions',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });

  app.delete('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'DELETE /api/v1/interventions/:id',
      'Developer 3 (Projects, Scenarios & Interventions)'
    );
  });
}
