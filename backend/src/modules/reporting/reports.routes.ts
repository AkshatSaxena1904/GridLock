import type { FastifyInstance } from 'fastify';
import {
  paginationQuerySchema,
  parseOrThrow,
  uuidParamSchema,
} from '../../schemas/common.js';
import { createReportBodySchema } from '../../schemas/planning.schema.js';
import { NotImplementedError } from '../../utils/errors.js';

/**
 * Workstream 5: Impact Assessment & Reporting
 * Mounted at /api/v1/reports
 */
export async function reportsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    parseOrThrow(paginationQuerySchema, request.query);
    throw new NotImplementedError(
      'GET /api/v1/reports',
      'Developer 5 (Impact Assessment & Reporting)'
    );
  });

  app.post('/', async (request) => {
    parseOrThrow(createReportBodySchema, request.body);
    throw new NotImplementedError(
      'POST /api/v1/reports',
      'Developer 5 (Impact Assessment & Reporting)'
    );
  });

  app.get('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/reports/:id',
      'Developer 5 (Impact Assessment & Reporting)'
    );
  });

  app.get('/assessments/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/reports/assessments/:id',
      'Developer 5 (Impact Assessment & Reporting)'
    );
  });
}
