const { HttpError, err } = require('../utils/responses');

// Express error funnel — mirrors GlobalExceptionHandler in Java.
// ponytail: map our HttpError subclasses by status, fall through to 500. Don't log full stack on prod.
// Note: parameter name shadows the imported `err()` helper. Use `mkErr` to disambiguate.
function errorHandler(e, req, res, next) { // eslint-disable-line no-unused-vars
  if (e instanceof HttpError) {
    return res.status(e.status).json(err(e.code, e.message, e.status));
  }

  if (e && e.message && e.message.includes('Unsupported')) {
    return res.status(400).json(err('BAD_REQUEST', e.message, 400));
  }

  console.error('[unhandled]', e);
  return res.status(500).json(err('INTERNAL_ERROR', 'Internal server error', 500));
}

module.exports = errorHandler;