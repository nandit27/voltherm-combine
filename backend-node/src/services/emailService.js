const nodemailer = require('nodemailer');
const { Errors } = require('../utils/responses');

const EMAIL_RE = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

class EmailService {
  constructor({ host, port, user, pass, receiver }) {
    this.host = host;
    this.port = port;
    this.user = user;
    this.pass = pass;
    this.receiver = receiver;
  }

  isConfigured() {
    return !!(this.user && this.pass && this.receiver);
  }

  // Test that the SMTP credentials actually work. Used by /settings/email/sender.
  // ponytail: opens a verify() against the SMTP server to fail fast before swapping creds in memory.
  async testCredentials(email, password) {
    const transporter = nodemailer.createTransport({
      host: this.host,
      port: this.port,
      secure: false,
      auth: { user: email, pass: password },
      requireTLS: true,
    });
    try {
      await transporter.verify();
    } finally {
      transporter.close();
    }
  }

  createTransporter() {
    return nodemailer.createTransport({
      host: this.host,
      port: this.port,
      secure: false,
      auth: { user: this.user, pass: this.pass },
      requireTLS: true,
    });
  }

  updateReceiver(email) {
    if (!email || !email.trim()) throw Errors.validation('Receiver email cannot be empty');
    if (!EMAIL_RE.test(email)) throw Errors.validation('Invalid email format');
    this.receiver = email;
  }

  async updateSender(email, password) {
    if (!email || !email.trim()) throw Errors.validation('Sender email cannot be empty');
    if (!password || !password.trim()) throw Errors.validation('App password is required and cannot be empty');
    if (!EMAIL_RE.test(email)) throw Errors.validation('Invalid email format');
    try {
      await this.testCredentials(email, password);
    } catch (e) {
      throw Errors.validation('Failed to authenticate with provided credentials. Please verify your email and app password.');
    }
    this.user = email;
    this.pass = password;
  }

  async sendInquiryNotification(inquiry) {
    if (!this.isConfigured()) return;
    const transporter = this.createTransporter();
    try {
      await transporter.sendMail({
        from: this.user,
        to: this.receiver,
        subject: `New Inquiry Received - ${inquiry.name}`,
        html: renderInquiryHtml(inquiry),
      });
    } finally {
      transporter.close();
    }
  }

  async sendOtpEmail(username, otp) {
    if (!this.isConfigured()) throw new Error('Email not configured');
    const transporter = this.createTransporter();
    try {
      await transporter.sendMail({
        from: this.user,
        to: this.receiver,
        subject: 'Password Change OTP - Voltherm Admin',
        html: renderOtpHtml(username, otp),
      });
    } finally {
      transporter.close();
    }
  }
}

// ─────────────────────── HTML renderers (kept terse on purpose) ───────────────────────
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatDate(iso) {
  const d = iso ? new Date(iso) : new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function renderInquiryHtml(i) {
  const company = i.company && i.company.trim() ? i.company : '--';
  let productsTable = '';
  if (Array.isArray(i.cartItems) && i.cartItems.length > 0) {
    const rows = i.cartItems.map((ci, idx) => {
      const bg = idx % 2 === 0 ? '#ffffff' : '#f2f2f2';
      return `<tr style="background-color:${bg};">
        <td style="padding:7px 10px;border:1px solid #ddd;text-align:center;color:#555;">${idx + 1}</td>
        <td style="padding:7px 10px;border:1px solid #ddd;color:#333;">${escapeHtml(ci.title)}</td>
        <td style="padding:7px 10px;border:1px solid #ddd;text-align:center;color:#333;font-weight:bold;">${ci.quantity}</td>
      </tr>`;
    }).join('');
    productsTable = `
      <div class="field">
        <span class="label">Products Enquired:</span>
        <table style="width:100%;border-collapse:collapse;margin-top:10px;font-size:14px;font-family:Arial,sans-serif;">
          <thead>
            <tr>
              <th style="background-color:#4CAF50;color:#fff;text-align:center;padding:8px 10px;border:1px solid #45a049;width:5%;">#</th>
              <th style="background-color:#4CAF50;color:#fff;text-align:left;padding:8px 10px;border:1px solid #45a049;">Product</th>
              <th style="background-color:#4CAF50;color:#fff;text-align:center;padding:8px 10px;border:1px solid #45a049;width:10%;">Qty</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  return `<!DOCTYPE html><html><head><style>
    body{font-family:Arial,sans-serif;line-height:1.6;color:#333;}
    .container{max-width:600px;margin:0 auto;padding:20px;}
    .header{background-color:#4CAF50;color:#fff;padding:20px;text-align:center;}
    .content{background-color:#f9f9f9;padding:20px;border:1px solid #ddd;}
    .field{margin-bottom:15px;}
    .label{font-weight:bold;color:#555;}
    .value{margin-left:10px;color:#000;}
    .footer{margin-top:20px;padding-top:20px;border-top:1px solid #ddd;text-align:center;color:#777;font-size:12px;}
  </style></head><body><div class="container">
    <div class="header"><h2>New Inquiry Received</h2></div>
    <div class="content">
      <div class="field"><span class="label">Inquiry ID:</span><span class="value">${escapeHtml(i.id)}</span></div>
      <div class="field"><span class="label">Name:</span><span class="value">${escapeHtml(i.name)}</span></div>
      <div class="field"><span class="label">Email:</span><span class="value">${escapeHtml(i.email)}</span></div>
      <div class="field"><span class="label">Phone:</span><span class="value">${escapeHtml(i.phoneNumber || 'Not provided')}</span></div>
      <div class="field"><span class="label">Company:</span><span class="value">${escapeHtml(company)}</span></div>
      ${productsTable}
      <div class="field">
        <span class="label">Message:</span>
        <div class="value" style="margin-top:10px;padding:10px;background-color:#fff;border-left:3px solid #4CAF50;">${escapeHtml(i.requirements || 'No message provided')}</div>
      </div>
      <div class="field"><span class="label">Submitted At:</span><span class="value">${escapeHtml(formatDate(i.createdAt))}</span></div>
    </div>
    <div class="footer"><p>This is an automated notification from Voltherm Inquiry System.</p></div>
  </div></body></html>`;
}

function renderOtpHtml(username, otp) {
  return `<!DOCTYPE html><html><head><style>
    body{font-family:Arial,sans-serif;line-height:1.6;color:#333;}
    .container{max-width:600px;margin:0 auto;padding:20px;}
    .header{background-color:#4CAF50;color:#fff;padding:20px;text-align:center;}
    .content{background-color:#f9f9f9;padding:20px;border:1px solid #ddd;}
    .otp-box{background-color:#fff;border:2px solid #4CAF50;padding:20px;text-align:center;font-size:32px;font-weight:bold;letter-spacing:8px;margin:20px 0;}
    .warning{color:#ff5722;font-weight:bold;margin-top:20px;}
    .footer{margin-top:20px;padding-top:20px;border-top:1px solid #ddd;text-align:center;color:#777;font-size:12px;}
  </style></head><body><div class="container">
    <div class="header"><h2>Password Change Request</h2></div>
    <div class="content">
      <p>Hello <strong>${escapeHtml(username)}</strong>,</p>
      <p>You have requested to change your password. Please use the following OTP to complete the process:</p>
      <div class="otp-box">${escapeHtml(otp)}</div>
      <p>This OTP will expire in <strong>5 minutes</strong>.</p>
      <p class="warning">⚠️ If you did not request this password change, please ignore this email and ensure your account is secure.</p>
    </div>
    <div class="footer"><p>This is an automated message from Voltherm Admin System.</p></div>
  </div></body></html>`;
}

module.exports = EmailService;