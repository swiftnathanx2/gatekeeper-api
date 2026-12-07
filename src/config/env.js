import dotenv from 'dotenv';
import { z } from 'zod';

const mode = process.env.NODE_ENV ?? 'development';

dotenv.config({ path: `.env.${mode}`, quiet: true });
dotenv.config({ quiet: true });

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(8000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  DATABASE_URL: z.url('Please set DATABASE_URL'),
});

export const ENV = schema.parse(process.env);
