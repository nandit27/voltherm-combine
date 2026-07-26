const express = require('express');
const session = require('express-session');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const config = require('./config');
const { makeUploader } = require('./utils/upload');
const errorHandler = require('./middleware/errorHandler');
const gridfs = require('./db/gridfs');

const AuthService = require('./services/authService');
const FileService = require('./services/fileService');
const ProductService = require('./services/productService');
const CertificateService = require('./services/certificateService');
const InquiryService = require('./services/inquiryService');
const ContactInfoService = require('./services/contactInfoService');
const EmailService = require('./services/emailService');

// Repositories — pick JSON or Mongo based on STORAGE_MODE.
// ponytail: one wire site, two implementations behind the same interface.
const useMongo = !!process.env.MONGODB_URI;
const storageMode = process.env.STORAGE_MODE || (useMongo ? 'gridfs' : 'local');

const ProductRepo = useMongo ? require('./repositories/productRepositoryMongo') : require('./repositories/productRepository');
const CertificateRepo = useMongo ? require('./repositories/certificateRepositoryMongo') : require('./repositories/certificateRepository');
const ContactInfoRepo = useMongo ? require('./repositories/contactInfoRepositoryMongo') : require('./repositories/contactInfoRepository');
const InquiryRepo = useMongo ? require('./repositories/inquiryRepositoryMongo') : require('./repositories/inquiryRepository');

const fileService = new FileService({ imagesDir: config.paths.images, pdfsDir: config.paths.pdfs, mode: storageMode });

const authService = new AuthService(config.admin);
const emailService = new EmailService({
  host: config.mail.host, port: config.mail.port,
  user: config.mail.user, pass: config.mail.pass, receiver: config.mail.receiver,
});

function makeRepo(Cls, seedPath) {
  return useMongo ? new Cls(seedPath) : new Cls(seedPath);
}

const productRepo = makeRepo(ProductRepo, config.paths.productsJson);
const certificateRepo = makeRepo(CertificateRepo, config.paths.certificatesJson);
const contactInfoRepo = makeRepo(ContactInfoRepo, config.paths.contactInfoJson);
const inquiryRepo = useMongo ? new InquiryRepo() : new InquiryRepo(config.paths.inquiriesJson);

const productService = new ProductService({ repository: productRepo, fileService });
const certificateService = new CertificateService({ repository: certificateRepo, fileService });
const inquiryService = new InquiryService({ repository: inquiryRepo, emailService });
const contactInfoService = new ContactInfoService({ repository: contactInfoRepo });

const upload = makeUploader();

const app = express();
app.set('trust proxy', 1);
app.use(morgan(config.env === 'dev' ? 'dev' : 'combined'));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (config.corsAllowedOrigins.includes(origin)) return cb(null, true);
    return cb(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 3600,
}));

// Session storage — in-memory locally (single process), Mongo in serverless.
// ponytail: connect-mongo is the standard adapter; using one dependency is fine here.
let sessionStore;
if (useMongo) {
  const MongoStore = require('connect-mongo');
  sessionStore = MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    dbName: process.env.MONGODB_DB || 'voltherm',
    collectionName: 'sessions',
    ttl: 30 * 60,
  });
}

app.use(session({
  name: 'connect.sid',
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: {
    httpOnly: true,
    secure: config.env === 'prod',
    sameSite: config.env === 'prod' ? 'none' : 'lax',
    maxAge: 30 * 60 * 1000,
  },
}));

// Image serving:
//  - local mode:  express.static('/images') reads from imagesDir
//  - gridfs mode: an Express route streams the file out of the images bucket
if (storageMode === 'gridfs') {
  app.get('/images/:filename', async (req, res, next) => {
    try {
      const stream = await gridfs.openDownloadStream('images', req.params.filename);
      if (!stream) return res.status(404).end();
      // Best-effort content type from the stored file metadata.
      const bucket = await gridfs.getBucket('images');
      const files = await bucket.find({ filename: req.params.filename }).limit(1).toArray();
      if (files[0] && files[0].contentType) res.setHeader('Content-Type', files[0].contentType);
      stream.on('error', next);
      stream.pipe(res);
    } catch (e) { next(e); }
  });
} else {
  app.use('/images', express.static(config.paths.images, { maxAge: '1h' }));
}

app.get('/health', (req, res) => res.json({ status: 'ok', env: config.env, storage: storageMode }));

const buildAuthRouter = require('./routes/auth');
const buildProductRouter = require('./routes/products');
const buildCertificateRouter = require('./routes/certificates');
const buildInquiryRouter = require('./routes/inquiries');
const buildContactInfoRouter = require('./routes/contactInfo');
const buildSettingsRouter = require('./routes/settings');

app.use('/api/admin', buildAuthRouter({ authService }));
app.use('/api/products', buildProductRouter({ service: productService, upload }));
app.use('/api/certificates', buildCertificateRouter({ service: certificateService, upload }));
app.use('/api/inquiries', buildInquiryRouter({ service: inquiryService }));
app.use('/api/contact-info', buildContactInfoRouter({ service: contactInfoService }));
app.use('/api/settings', buildSettingsRouter({ authService, emailService }));

app.use((req, res) => res.status(404).json({
  success: false,
  error: { code: 'NOT_FOUND', message: `Route not found: ${req.method} ${req.path}`, status: 404 },
}));

app.use(errorHandler);

// Only listen when running directly (not in serverless).
if (require.main === module) {
  const server = app.listen(config.port, () => {
    console.log(`✓ Voltherm backend (Node) listening on http://localhost:${config.port}  [${config.env}] storage=${storageMode}`);
  });
  module.exports = { app, server };
}

// Vercel serverless entry — export the app.
module.exports = app;