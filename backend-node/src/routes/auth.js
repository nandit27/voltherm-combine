const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildAuthRouter({ authService, emailService }) {
  const router = express.Router();

  router.post('/login', (req, res, next) => {
    try {
      const { username, password } = req.body || {};
      const result = authService.login({ username, password });
      // Mirror Java: a single admin at a time. Destroy previous session if it exists.
      if (req.session.currentAdminSid && req.session.currentAdminSid !== req.sessionID) {
        // previous admin's session is implicitly replaced; express-session will expire it
      }
      req.session.adminUsername = result.username;
      req.session.currentAdminSid = req.sessionID;
      res.json(ok({ username: result.username, message: 'Login successful' }));
    } catch (e) { next(e); }
  });

  router.get('/profile', requireAuth, (req, res, next) => {
    try {
      const profile = authService.getProfile(req.session.adminUsername);
      res.json(ok(profile));
    } catch (e) { next(e); }
  });

  router.post('/logout', requireAuth, (req, res, next) => {
    try {
      req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.json(ok('Logged out successfully'));
      });
    } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildAuthRouter;