import { fail } from '../utils/response.js';

export function notFound(req, res) {
  return fail(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = Number(err.status || 500);
  const message =
    status >= 500 ? 'Internal server error' : err.message || 'Request failed';

  if (process.env.NODE_ENV === 'development') {
    // Keep stack for debugging; avoid leaking in prod
    // eslint-disable-next-line no-console
    console.error(err);
  }

  return fail(res, status, message, process.env.NODE_ENV === 'development' ? err.details : undefined);
}

