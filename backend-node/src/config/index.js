// Tiny .env loader (no dotenv dep). Lines: KEY=value. # comments.
// ponytail: skipping dotenv; Node 20 supports --env-file but reading manually is one fewer flag.
const fs = require('fs');
const path = require('path');

function loadEnv(envPath = path.join(__dirname, '..', '..', '.env')) {
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}
loadEnv();

const root = path.resolve(__dirname, '..', '..');

module.exports = {
  port: parseInt(process.env.PORT || '8080', 10),
  env: process.env.NODE_ENV || 'dev',
  sessionSecret: process.env.SESSION_SECRET || 'voltherm-dev-secret-change-me',
  admin: {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'admin123',
  },
  corsAllowedOrigins: (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:3000')
    .split(',').map(s => s.trim()).filter(Boolean),
  mail: {
    host: process.env.MAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.MAIL_PORT || '587', 10),
    user: process.env.MAIL_USERNAME || '',
    pass: process.env.MAIL_PASSWORD || '',
    receiver: process.env.COMPANY_EMAIL || '',
  },
  paths: {
    root,
    images: path.resolve(root, process.env.APP_IMAGES_DIR || './images'),
    pdfs: path.resolve(root, process.env.APP_PDFS_DIR || './pdfs'),
    productsJson: path.resolve(root, process.env.APP_PRODUCTS_JSON || './data/products.json'),
    inquiriesJson: path.resolve(root, process.env.APP_INQUIRIES_JSON || './data/inquiries.json'),
    contactInfoJson: path.resolve(root, process.env.APP_CONTACT_INFO_JSON || './data/contact-info.json'),
    certificatesJson: path.resolve(root, process.env.APP_CERTIFICATES_JSON || './data/certificates.json'),
  },
};