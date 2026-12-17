const { ZodError } = require('zod');

function errorHandler(error, req, res, _next) {
  if (res.headersSent) return;
  const status = error.status || (error instanceof ZodError ? 400 : error.code === 'LIMIT_FILE_SIZE' ? 413 : 500);
  const code = error.code || (status === 404 ? 'NOT_FOUND' : status === 400 ? 'VALIDATION_ERROR' : 'INTERNAL_ERROR');
  const message = status >= 500 ? 'Something went wrong. Please try again.' : error.message;
  if (status >= 500) req.log?.error({ err: error }, 'request failed');
  res.status(status).json({
    error: {
      code,
      message,
      ...(error.details && status < 500 ? { details: error.details } : {})
    }
  });
}

module.exports = { errorHandler };
