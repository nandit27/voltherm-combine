const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { ensureDir, extFromName } = require('../utils/upload');
const { Errors } = require('../utils/responses');

// Stores uploaded images under <imagesDir>/<filename> and pdfs under <pdfsDir>/<filename>.
// Returns the URL the frontend should fetch (/images/...) for images and the filename for pdfs.
class FileService {
  constructor({ imagesDir, pdfsDir }) {
    this.imagesDir = imagesDir;
    this.pdfsDir = pdfsDir;
    ensureDir(imagesDir);
    ensureDir(pdfsDir);
  }

  storeImage(productId, file) {
    if (!file) throw Errors.badRequest('Image is required');
    const ext = extFromName(file.originalname, 'jpg');
    const filename = `${productId}-${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(this.imagesDir, filename), file.buffer);
    return `/images/${filename}`;
  }

  storePdf(productId, file) {
    if (!file) return null;
    const ext = extFromName(file.originalname, 'pdf');
    const filename = `${productId}-${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(this.pdfsDir, filename), file.buffer);
    return filename;
  }

  loadPdf(filename) {
    if (!filename) return null;
    const full = path.join(this.pdfsDir, filename);
    return fs.existsSync(full) ? full : null;
  }

  deleteFileSafe(dir, filename) {
    if (!filename) return;
    const full = path.join(dir, filename);
    if (fs.existsSync(full)) {
      try { fs.unlinkSync(full); } catch (_) { /* swallow */ }
    }
  }
}

module.exports = FileService;