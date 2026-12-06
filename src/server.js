import { createApp } from '#src/app.js';
import { ENV } from '#src/config/env.js';
import { logger } from '#src/middleware/logger.js';
import { pool } from '#src/db/pool.js';

const app = createApp();

const server = app.listen(ENV.PORT, () => {
  logger.info(`Server listening on port ${ENV.PORT} (${ENV.NODE_ENV})`);
});

let shuttingDown = false;

function shutdown(reason, exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info(`${reason} received, shutting down`);

  const timer = setTimeout(() => {
    logger.error('Shutdown took too long, forcing exit');
    process.exit(1);
  }, 10_000);
  timer.unref();

  server.close(async () => {
    await pool.end();
    logger.info('Server and database closed');
    process.exit(exitCode);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
