import pino from 'pino';
import { ENV } from '#src/config/env.js';

const isProduction = ENV.NODE_ENV === 'production';

const logger = pino({
  level: ENV.LOG_LEVEL || (isProduction ? 'info' : 'debug'),

  timestamp: pino.stdTimeFunctions.isoTime,

  redact: {
    paths: ['password', 'token', 'req.headers.authorization'],
    censor: '[REDACTED]',
  },

  transport: isProduction
    ? undefined
    : {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
});

export default logger;
