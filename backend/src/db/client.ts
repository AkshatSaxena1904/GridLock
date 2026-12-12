import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { buildDatabasePoolConfig } from '../config/database.js';
import { logger } from '../config/logger.js';
import * as schema from './schema/index.js';

export const pool = new Pool(buildDatabasePoolConfig());

pool.on('error', (err) => {
  logger.error({ err }, 'Unexpected PostgreSQL pool error');
});

export const db = drizzle(pool, { schema });

export interface DatabaseHealth {
  status: 'connected' | 'disconnected';
  latencyMs?: number;
  postgisVersion?: string | null;
  error?: string;
}

/**
 * Verifies PostgreSQL reachability and PostGIS availability without throwing.
 */
export async function checkDatabaseHealth(): Promise<DatabaseHealth> {
  const start = performance.now();
  try {
    const client = await pool.connect();
    try {
      await client.query('SELECT 1');
      let postgisVersion: string | null = null;
      try {
        const res = await client.query<{ version: string }>(
          'SELECT PostGIS_Version() AS version'
        );
        postgisVersion = res.rows[0]?.version ?? null;
      } catch {
        postgisVersion = null;
      }
      return {
        status: 'connected',
        latencyMs: Math.round(performance.now() - start),
        postgisVersion,
      };
    } finally {
      client.release();
    }
  } catch (err) {
    let message = 'Unable to connect to PostgreSQL';
    if (err instanceof AggregateError && err.errors.length > 0) {
      const first = err.errors[0] as { message?: string; code?: string };
      message = first.message || first.code || message;
    } else if (err instanceof Error) {
      const coded = err as Error & { code?: string };
      message = err.message || coded.code || message;
    }
    return {
      status: 'disconnected',
      latencyMs: Math.round(performance.now() - start),
      error: message,
    };
  }
}

export async function closeDatabasePool(): Promise<void> {
  await pool.end();
}
