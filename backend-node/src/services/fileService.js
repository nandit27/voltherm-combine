const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const { ensureDir, extFromName } = require('../utils/upload');
const { Errors } = require('../utils/responses');
const gridfs = require('../db/gridfs');

// Two modes:
//  - 'local' (default): writes to imagesDir/pdfsDir on disk. Used in dev and any non-Vercel host.
//  - 'gridfs': writes to MongoDB GridFS buckets. Used on Vercel serverless where the
//    filesystem is read-only except /tmp, and /tmp gets wiped on cold starts.
class FileService {
  constructor({ imagesDir, pdfsDir, mode = process.env.STORAGE_MODE || 'local' }) {
    this.imagesDir = imagesDir;
    this.pdfsDir = pdfsDir;
    this.mode = mode;
    if (mode === 'local') {
      ensureDir(imagesDir);
      ensureDir(pdfsDir);
    }
  }

  async storeImage(productId, file) {
    if (!file) throw Errors.badRequest('Image is required');
    const ext = extFromName(file.originalname, 'jpg');
    const filename = `${productId}-${crypto.randomUUID()}.${ext}`;
    if (this.mode === 'gridfs') {
      await gridfs.store('images', filename, file.buffer, file.mimetype);
    } else {
      fs.writeFileSync(path.join(this.imagesDir, filename), file.buffer);
    }
    return `/images/${filename}`;
  }

  async storePdf(productId, file) {
    if (!file) return null;
    const ext = extFromName(file.originalname, 'pdf');
    const filename = `${productId}-${crypto.randomUUID()}.${ext}`;
    if (this.mode === 'gridfs') {
      await gridfs.store('pdfs', filename, file.buffer, file.mimetype);
    } else {
      fs.writeFileSync(path.join(this.pdfsDir, filename), file.buffer);
    }
    return filename;
  }

  async loadPdfStream(filename) {
    if (!filename) return null;
    if (this.mode === 'gridfs') {
      return await gridfs.openDownloadStream('pdfs', filename);
    }
    const full = path.join(this.pdfsDir, filename);
    return fs.existsSync(full) ? fs.createReadStream(full) : null;
  }

  async deleteFile(bucketOrDir, filename) {
    if (!filename) return;
    if (this.mode === 'gridfs') {
      await gridfs.deleteByFilename(bucketOrDir, filename);
    } else {
      const full = path.join(bucketOrDir, filename);
      if (fs.existsSync(full)) { try { fs.unlinkSync(full); } catch (_) {} }
    }
  }
}

module.exports = FileService;