const express = require('express');
const { ok, Errors, HttpError } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

// ponytail: every thrown error here is an HttpError so errorHandler maps status/code correctly.
// Plain Error instances would fall through to 500 in the global handler.
function buildSettingsRouter({ authService, emailService }) {
  const router = express.Router();

  router.post('/password/initiate', requireAuth, async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body || {};
      const username = req.session.adminUsername;

      if (!authService.verifyCurrentPassword(currentPassword)) {
        throw Errors.unauthorized('Current password is incorrect');
      }
      authService.validatePasswordStrength(newPassword);

      if (!emailService.isConfigured()) {
        throw Errors.validation(
          'Email service is not configured. Please set up sender and receiver email addresses in Admin Settings before using OTP-based password change.'
        );
      }

      const otp = authService.generateOtp();
      authService.storeOtp(username, otp);
      await emailService.sendOtpEmail(username, otp);

      res.json(ok('OTP has been sent to your email. It will expire in 5 minutes.'));
    } catch (e) {
      if (!(e instanceof HttpError)) {
        return next(Errors.validation(e.message || 'Failed to send OTP email'));
      }
      next(e);
    }
  });

  router.post('/password/verify', requireAuth, (req, res, next) => {
    try {
      const { otp, newPassword } = req.body || {};
      const username = req.session.adminUsername;

      const data = authService.getOtp(username);
      if (!data) throw Errors.validation('No OTP found. Please initiate password change first.');
      if (data.otp !== otp) throw Errors.validation('Invalid OTP');
      authService.validatePasswordStrength(newPassword);
      authService.setCredentials({ password: newPassword });
      authService.removeOtp(username);
      res.json(ok('Password changed successfully'));
    } catch (e) { next(e); }
  });

  router.post('/username', requireAuth, (req, res, next) => {
    try {
      const { currentPassword, newUsername } = req.body || {};
      if (!authService.verifyCurrentPassword(currentPassword)) {
        throw Errors.unauthorized('Current password is incorrect');
      }
      if (!newUsername || !newUsername.trim()) throw Errors.validation('New username cannot be empty');
      if (newUsername.length < 3) throw Errors.validation('Username must be at least 3 characters long');
      authService.setCredentials({ username: newUsername });
      req.session.adminUsername = newUsername;
      res.json(ok('Username changed successfully'));
    } catch (e) { next(e); }
  });

  router.post('/email/receiver', requireAuth, (req, res, next) => {
    try {
      emailService.updateReceiver((req.body || {}).receiverEmail);
      res.json(ok(`Receiver email updated successfully to: ${emailService.receiver}`));
    } catch (e) { next(e); }
  });

  router.post('/email/sender', requireAuth, async (req, res, next) => {
    try {
      const { senderEmail, appPassword } = req.body || {};
      await emailService.updateSender(senderEmail, appPassword);
      res.json(ok('Sender email and credentials updated successfully'));
    } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildSettingsRouter;