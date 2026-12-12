import { buildApp } from './app.js';
import { env } from './config/env.js';
import { checkDatabaseHealth, closeDatabasePool } from './db/client.js';

async function start(): Promise<void> {
  const app = await buildApp();

  // Log initial database status without preventing startup if DB isn't booted yet
  const dbHealth = await checkDatabaseHealth();
  if (dbHealth.status === 'connected') {
    app.log.info(
      { latencyMs: dbHealth.latencyMs, postgisVersion: dbHealth.postgisVersion },
      'Connected to PostgreSQL + PostGIS'
    );
  } else {
    app.log.warn(
      { error: dbHealth.error },
      'PostgreSQL is not reachable at startup; health endpoint will report degraded DB status'
    );
  }

  let shuttingDown = false;
  const shutdown = async (signal: NodeJS.Signals) => {
    if (shuttingDown) return;
    shuttingDown = true;
    app.log.info({ signal }, 'Graceful shutdown initiated');

    const forceTimer = setTimeout(() => {
      app.log.error('Graceful shutdown timed out; forcing exit');
      process.exit(1);
    }, env.SHUTDOWN_TIMEOUT_MS);
    forceTimer.unref();

    try {
      await app.close();
      await closeDatabasePool();
      app.log.info('HTTP server and PostgreSQL pool closed cleanly');
      process.exit(0);
    } catch (err) {
      app.log.error({ err }, 'Error during graceful shutdown');
      process.exit(1);
    }
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));

  try {
    await app.listen({ host: env.HOST, port: env.PORT });
    app.log.info(
      { host: env.HOST, port: env.PORT, apiPrefix: '/api/v1' },
      'Gridlock backend server listening'
    );
  } catch (err) {
    app.log.fatal({ err }, 'Failed to start Gridlock backend server');
    await closeDatabasePool();
    process.exit(1);
  }
}

void start();
