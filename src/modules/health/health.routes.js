import { Router } from 'express';
import { pool } from '#src/db/pool.js';
import logger from '#src/middleware/logger.js';

export const healthRouter = Router();

healthRouter.get('/', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', db: 'up' });
  } catch (err) {
    logger.error(err, `Health check: database unreachable`);
    res.status(503).json({ status: 'degraded', db: 'down' });
  }
});
