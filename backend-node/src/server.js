const express = require('express');
const session = require('express-session');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');

const config = require('./config');
const { makeUploader } = require('./utils/upload');
const errorHandler = require('./middleware/errorHandler');

const AuthService = require('./services/authService');
const FileService = require('./services/fileService');
const ProductService = require('./services/productService');
const CertificateService = require('./services/certificateService');
const InquiryService = require('./services/inquiryService');
const ContactInfoService = require('./services/contactInfoService');
const EmailService = require('./services/emailService');

const ProductRepository = require('./repositories/productRepository');
const CertificateRepository = require('./repositories/certificateRepository');
const ContactInfoRepository = require('./repositories/contactInfoRepository');
const InquiryRepository = require('./repositories/inquiryRepository');

const buildAuthRouter = require('./routes/auth');
const buildProductRouter = require('./routes/products');
const buildCertificateRouter = require('./routes/certificates');
const buildInquiryRouter = require('./routes/inquiries');
const buildContactInfoRouter = require('./routes/contactInfo');
const buildSettingsRouter = require('./routes/settings');

// ponytail: single boot path, fail fast if config/data dirs aren't reachable.
fs.mkdirSync(config.paths.images, { recursive: true });
fs.mkdirSync(config.paths.pdfs, { recursive: true });

const emailService = new EmailService({
  host: config.mail.host,
  port: config.mail.port,
  user: config.mail.user,
  pass: config.mail.pass,
  receiver: config.mail.receiver,
});

const authService = new AuthService(config.admin);
const fileService = new FileService({ imagesDir: config.paths.images, pdfsDir: config.paths.pdfs });

const productRepo = new ProductRepository(config.paths.productsJson);
const certificateRepo = new CertificateRepository(config.paths.certificatesJson);
const contactInfoRepo = new ContactInfoRepository(config.paths.contactInfoJson);
const inquiryRepo = new InquiryRepository(config.paths.inquiriesJson);

const productService = new ProductService({ repository: productRepo, fileService });
const certificateService = new CertificateService({ repository: certificateRepo, fileService });
const inquiryService = new InquiryService({ repository: inquiryRepo, emailService });
const contactInfoService = new ContactInfoService({ repository: contactInfoRepo });

const upload = makeUploader();

const app = express();

// ponytail: trust proxy for production cookies behind a load balancer (matches prod cookie security).
app.set('trust proxy', 1);
app.use(morgan(config.env === 'dev' ? 'dev' : 'combined'));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: (origin, cb) => {
    // Allow same-origin / curl (no Origin header) or any explicit allow-list entry.
    if (!origin) return cb(null, true);
    if (config.corsAllowedOrigins.includes(origin)) return cb(null, true);
    return cb(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 3600,
}));

app.use(session({
  name: 'connect.sid',
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: config.env === 'prod',
    sameSite: config.env === 'prod' ? 'none' : 'lax',
    maxAge: 30 * 60 * 1000, // 30 minutes, matches Spring session timeout
  },
}));

// Static images (mirrors /images/** resource handler in WebConfig)
app.use('/images', express.static(config.paths.images, { maxAge: '1h' }));

// Health
app.get('/health', (req, res) => res.json({ status: 'ok', env: config.env }));

// API routes
app.use('/api/admin', buildAuthRouter({ authService, emailService }));
app.use('/api/products', buildProductRouter({ service: productService, upload, imagesDir: config.paths.images }));
app.use('/api/certificates', buildCertificateRouter({ service: certificateService, upload }));
app.use('/api/inquiries', buildInquiryRouter({ service: inquiryService }));
app.use('/api/contact-info', buildContactInfoRouter({ service: contactInfoService }));
app.use('/api/settings', buildSettingsRouter({ authService, emailService }));

// 404 fallthrough
app.use((req, res) => res.status(404).json({
  success: false,
  error: { code: 'NOT_FOUND', message: `Route not found: ${req.method} ${req.path}`, status: 404 },
}));

app.use(errorHandler);

const server = app.listen(config.port, () => {
  console.log(`✓ Voltherm backend (Node) listening on http://localhost:${config.port}  [${config.env}]`);
});

module.exports = { app, server };