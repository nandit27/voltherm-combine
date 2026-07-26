// Tiny helpers that mirror the Java ApiResponse envelope so the frontend keeps working.
function ok(data, pagination) {
  const res = { success: true, data };
  if (pagination) res.pagination = pagination;
  return res;
}

function err(code, message, status) {
  return { success: false, error: { code, message, status } };
}

class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const Errors = {
  notFound: (msg) => new HttpError(404, 'NOT_FOUND', msg),
  unauthorized: (msg) => new HttpError(401, 'UNAUTHORIZED', msg),
  badRequest: (msg) => new HttpError(400, 'BAD_REQUEST', msg),
  validation: (msg) => new HttpError(400, 'VALIDATION_ERROR', msg),
  conflict: (msg) => new HttpError(409, 'CONFLICT', msg),
};

module.exports = { ok, err, HttpError, Errors };