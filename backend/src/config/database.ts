import type { PoolConfig } from 'pg';
import { env } from './env.js';

export function buildDatabasePoolConfig(): PoolConfig {
  return {
    connectionString: env.DATABASE_URL,
    min: env.DB_POOL_MIN,
    max: env.DB_POOL_MAX,
    idleTimeoutMillis: env.DB_IDLE_TIMEOUT_MS,
    connectionTimeoutMillis: env.DB_CONNECTION_TIMEOUT_MS,
    ssl: env.DB_SSL ? { rejectUnauthorized: false } : false,
  };
}
