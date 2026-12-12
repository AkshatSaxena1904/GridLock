import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../src/app.js';

describe('Health & Core Server Endpoints', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({ logger: false });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/health returns a standardized success envelope', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/health',
      headers: {
        origin: 'http://localhost:5173',
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:5173');

    const body = response.json();
    expect(body.success).toBe(true);
    expect(body.meta.apiVersion).toBe('v1');
    expect(body.data.service).toBe('gridlock-backend');
    expect(['ok', 'degraded']).toContain(body.data.status);
    expect(['connected', 'disconnected']).toContain(body.data.database.status);
  });

  it('GET /api/v1/health/db returns 200 when connected or 503 when disconnected', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/health/db',
    });

    expect([200, 503]).toContain(response.statusCode);
    const body = response.json();
    expect(body.success).toBe(true);
    expect(['connected', 'disconnected']).toContain(body.data.status);
  });

  it('returns standardized 404 error envelope for unknown routes', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/does-not-exist',
    });

    expect(response.statusCode).toBe(404);
    const body = response.json();
    expect(body.success).toBe(false);
    expect(body.error.code).toBe('ROUTE_NOT_FOUND');
  });
});
