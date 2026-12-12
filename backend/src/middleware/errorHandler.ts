import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
import { AppError } from '../utils/errors.js';
import { sendError } from '../utils/response.js';

export function globalErrorHandler(
  error: FastifyError | Error,
  request: FastifyRequest,
  reply: FastifyReply
): void {
  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      request.log.error({ err: error, code: error.code }, error.message);
    } else {
      request.log.warn({ code: error.code, statusCode: error.statusCode }, error.message);
    }
    sendError(reply, error.statusCode, error.code, error.message, error.details);
    return;
  }

  if (error instanceof ZodError) {
    const details = error.issues.map((issue) => ({
      field: issue.path.join('.') || undefined,
      message: issue.message,
    }));
    request.log.warn({ details }, 'Zod validation error');
    sendError(reply, 400, 'VALIDATION_ERROR', 'Request validation failed', details);
    return;
  }

  const fastifyErr = error as FastifyError;
  if (fastifyErr.validation) {
    sendError(reply, 400, 'VALIDATION_ERROR', fastifyErr.message);
    return;
  }

  const statusCode =
    typeof fastifyErr.statusCode === 'number' && fastifyErr.statusCode >= 400
      ? fastifyErr.statusCode
      : 500;

  request.log.error({ err: error }, 'Unhandled backend error');

  sendError(
    reply,
    statusCode,
    statusCode === 500 ? 'INTERNAL_SERVER_ERROR' : 'REQUEST_ERROR',
    statusCode === 500 ? 'An unexpected internal error occurred' : error.message
  );
}
