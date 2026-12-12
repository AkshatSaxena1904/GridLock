import pino, { type LoggerOptions } from 'pino';
import { env } from './env.js';

export function buildLoggerOptions(
  nodeEnv: typeof env.NODE_ENV = env.NODE_ENV,
  level: typeof env.LOG_LEVEL = env.LOG_LEVEL
): LoggerOptions {
  if (nodeEnv === 'test') {
    return { level: 'silent' };
  }

  const base: LoggerOptions = {
    level,
    base: {
      service: 'gridlock-backend',
      env: nodeEnv,
    },
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'password',
        'passwordHash',
        'databaseUrl',
      ],
      censor: '[REDACTED]',
    },
  };

  if (nodeEnv === 'development') {
    return {
      ...base,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'HH:MM:ss.l',
          ignore: 'pid,hostname',
        },
      },
    };
  }

  return base;
}

export const logger = pino(buildLoggerOptions());
