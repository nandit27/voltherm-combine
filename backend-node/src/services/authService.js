const crypto = require('crypto');
const { Errors } = require('../utils/responses');

// In-memory auth state — mirrors the Java AuthService singleton.
// Admin password is mutated in-memory when changed via settings; we don't
// persist it because there's no admin JSON store in the original backend either.
class AuthService {
  constructor({ username, password }) {
    this.username = username;
    this.password = password;
    this.otpStore = new Map(); // username -> { otp, expiresAt }
    this.otpTtlMs = 5 * 60 * 1000;
  }

  login({ username, password }) {
    if (username !== this.username || password !== this.password) {
      throw Errors.unauthorized('Invalid credentials');
    }
    return { username };
  }

  getProfile(username) {
    return { username };
  }

  generateOtp() {
    return String(100000 + Math.floor(Math.random() * 900000));
  }

  storeOtp(username, otp) {
    this.otpStore.set(username, { otp, expiresAt: Date.now() + this.otpTtlMs });
  }

  getOtp(username) {
    const data = this.otpStore.get(username);
    if (!data) return null;
    if (Date.now() > data.expiresAt) {
      this.otpStore.delete(username);
      return null;
    }
    return data;
  }

  removeOtp(username) { this.otpStore.delete(username); }

  // Used by the settings flow — keeps the current password in memory.
  setCredentials({ username, password }) {
    if (username) this.username = username;
    if (password) this.password = password;
  }

  // Used by settings — exposes password so the change flow can verify "current password".
  verifyCurrentPassword(current) { return current === this.password; }

  validatePasswordStrength(password) {
    if (!password || password.length < 8) {
      throw Errors.validation('Password must be at least 8 characters long');
    }
    if (!/[A-Z]/.test(password)) throw Errors.validation('Password must contain at least one uppercase letter');
    if (!/[a-z]/.test(password)) throw Errors.validation('Password must contain at least one lowercase letter');
    if (!/\d/.test(password)) throw Errors.validation('Password must contain at least one digit');
    if (!/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
      throw Errors.validation('Password must contain at least one special character');
    }
  }
}

module.exports = AuthService;