import Fastify, { type FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { env } from './config/env.js';
import { buildLoggerOptions } from './config/logger.js';
import { globalErrorHandler } from './middleware/errorHandler.js';
import { registerApiV1Routes } from './routes/index.js';
import { sendError, sendSuccess } from './utils/response.js';

export interface BuildAppOptions {
  logger?: boolean;
}

export async function buildApp(options: BuildAppOptions = {}): Promise<FastifyInstance> {
  const app = Fastify({
    logger: options.logger === false ? false : buildLoggerOptions(),
    trustProxy: true,
    requestIdHeader: 'x-request-id',
  });

  await app.register(helmet, {
    contentSecurityPolicy: false,
  });

  await app.register(cors, {
    origin: (origin, callback) => {
      // Allow non-browser clients (curl, server-to-server, tests) and configured origins
      if (!origin || env.CORS_ORIGINS.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin '${origin}' not permitted by CORS`), false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  app.setErrorHandler(globalErrorHandler);

  app.setNotFoundHandler((request, reply) => {
    sendError(
      reply,
      404,
      'ROUTE_NOT_FOUND',
      `Route ${request.method} ${request.url} does not exist`
    );
  });

  app.get('/', (_request, reply) => {
    return sendSuccess(reply, {
      service: 'gridlock-backend',
      status: 'ok',
      apiPrefix: '/api/v1',
      endpoints: [
        '/api/v1/health',
        '/api/v1/health/db',
        '/api/v1/cities',
        '/api/v1/roads',
        '/api/v1/intersections',
        '/api/v1/projects',
        '/api/v1/scenarios',
        '/api/v1/interventions',
        '/api/v1/simulations',
        '/api/v1/reports',
      ],
    });
  });

  await app.register(registerApiV1Routes, { prefix: '/api/v1' });

  return app;
}
