import { logger } from '#src/utils/logger.js'; // match your export style
import { AppError } from '#src/utils/errors.js';
import { ENV } from '#src/config/env.js';

export function notFound(req, res) {
  res.status(404).json({
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, _req, res, _next) {
  let statusCode = 500;
  let message = 'Something went wrong';
  let issues;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    issues = err.issues;
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Request body is not valid JSON';
  } else if (err.code === '23503') {
    statusCode = 400;
    message = 'A referenced record does not exist';
  } else {
    const status = err.status ?? err.statusCode;
    if (status >= 400 && status < 500) {
      statusCode = status;
      message = err.message;
    }
  }

  if (statusCode >= 500) logger.error(err, 'Unexpected error');

  res.status(statusCode).json({
    statusCode,
    message,
    ...(issues && { issues }),
    ...(ENV.NODE_ENV === 'development' && { stack: err.stack }),
  });
}
