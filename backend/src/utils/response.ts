import type { FastifyReply } from 'fastify';
import type { ErrorDetail } from './errors.js';

export interface ResponseMeta {
  requestId: string;
  timestamp: string;
  apiVersion: 'v1';
  pagination?: {
    total: number;
    limit: number;
    offset: number;
  };
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: ResponseMeta;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ErrorDetail[];
  };
  meta: ResponseMeta;
}

export function buildMeta(
  requestId: string,
  pagination?: ResponseMeta['pagination']
): ResponseMeta {
  return {
    requestId,
    timestamp: new Date().toISOString(),
    apiVersion: 'v1',
    ...(pagination ? { pagination } : {}),
  };
}

export function sendSuccess<T>(
  reply: FastifyReply,
  data: T,
  statusCode = 200,
  pagination?: ResponseMeta['pagination']
): FastifyReply {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    data,
    meta: buildMeta(String(reply.request.id), pagination),
  };
  return reply.status(statusCode).send(payload);
}

export function sendError(
  reply: FastifyReply,
  statusCode: number,
  code: string,
  message: string,
  details?: ErrorDetail[]
): FastifyReply {
  const payload: ApiErrorResponse = {
    success: false,
    error: {
      code,
      message,
      ...(details && details.length > 0 ? { details } : {}),
    },
    meta: buildMeta(String(reply.request.id)),
  };
  return reply.status(statusCode).send(payload);
}
