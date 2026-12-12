import type { FastifyReply, FastifyRequest } from 'fastify';
import { getDatabaseHealth, getSystemHealth } from '../services/health.service.js';
import { sendSuccess } from '../utils/response.js';

export async function handleHealthCheck(
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<FastifyReply> {
  const health = await getSystemHealth();
  return sendSuccess(reply, health, 200);
}

export async function handleDatabaseHealthCheck(
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<FastifyReply> {
  const dbHealth = await getDatabaseHealth();
  const statusCode = dbHealth.status === 'connected' ? 200 : 503;
  return sendSuccess(reply, dbHealth, statusCode);
}
