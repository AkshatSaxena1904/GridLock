import { checkDatabaseHealth, type DatabaseHealth } from '../db/client.js';
import { env } from '../config/env.js';

export interface SystemHealthStatus {
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  environment: string;
  uptimeSeconds: number;
  timestamp: string;
  database: DatabaseHealth;
}

export async function getSystemHealth(): Promise<SystemHealthStatus> {
  const database = await checkDatabaseHealth();
  return {
    status: database.status === 'connected' ? 'ok' : 'degraded',
    service: 'gridlock-backend',
    version: '0.1.0',
    environment: env.NODE_ENV,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    database,
  };
}

export async function getDatabaseHealth(): Promise<DatabaseHealth> {
  return checkDatabaseHealth();
}
