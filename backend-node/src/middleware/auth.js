const { Errors } = require('../utils/responses');

// Gate that mirrors Java SecurityConfig's authenticated() rule.
// ponytail: one requireAuth helper used by every protected route — root-cause fix
// is at the middleware layer, not scattered per controller.
function requireAuth(req, res, next) {
  if (req.session && req.session.adminUsername) return next();
  return res.status(401).json({
    success: false,
    error: { code: 'UNAUTHORIZED', message: 'Admin authentication required', status: 401 },
  });
}

module.exports = { requireAuth };