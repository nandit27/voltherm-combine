const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Errors } = require('./responses');

// Two memory-storage uploads so we can route images to /images and pdfs to /pdfs
// with explicit filenames and validation in the service layer.
function makeUploader({ maxImageBytes = 5 * 1024 * 1024, maxPdfBytes = 15 * 1024 * 1024 } = {}) {
  const storage = multer.memoryStorage();
  return multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 }, // outer ceiling; per-field check below
    fileFilter: (req, file, cb) => {
      const field = file.fieldname;
      if (field === 'image') {
        if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
          return cb(Errors.badRequest(`Unsupported image type: ${file.mimetype}`));
        }
        if (file.size && file.size > maxImageBytes) {
          return cb(Errors.badRequest('Image file too large (max 5MB)'));
        }
      } else if (field === 'pdf') {
        if (file.mimetype !== 'application/pdf') {
          return cb(Errors.badRequest(`Unsupported PDF type: ${file.mimetype}`));
        }
        if (file.size && file.size > maxPdfBytes) {
          return cb(Errors.badRequest('PDF file too large (max 15MB)'));
        }
      }
      cb(null, true);
    },
  });
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function extFromName(originalName, fallback) {
  if (!originalName) return fallback;
  const ext = path.extname(originalName).replace(/^\./, '').toLowerCase();
  return ext || fallback;
}

module.exports = { makeUploader, ensureDir, extFromName };