const crypto = require('crypto');
const { Errors } = require('../utils/responses');

class ProductService {
  constructor({ repository, fileService }) {
    this.repo = repository;
    this.files = fileService;
    // productId -> stored pdf filename (mirrors the static pdfFileMap in Java)
    this.pdfMap = new Map();
  }

  list() { return this.repo.list(); }
  featured() { return this.repo.featured(); }

  findById(id) {
    const p = this.repo.findById(id);
    if (!p) throw Errors.notFound(`Product not found: ${id}`);
    return p;
  }

  create(product, imageFile, pdfFile) {
    // Assign a stable productId up front so image/pdf filenames and the response link line up.
    if (!product.productId) {
      product.productId = `prod-${crypto.randomUUID()}`;
    } else if (this.repo.findById(product.productId)) {
      throw Errors.badRequest('productId must be unique');
    }

    if (imageFile && imageFile.buffer && imageFile.buffer.length > 0) {
      product.imageUrl = this.files.storeImage(product.productId, imageFile);
    } else if (!product.imageUrl) {
      throw Errors.badRequest('Image is required for new product');
    }

    if (pdfFile && pdfFile.buffer && pdfFile.buffer.length > 0) {
      const filename = this.files.storePdf(product.productId, pdfFile);
      this.pdfMap.set(product.productId, filename);
      product.pdfDownloadUrl = `/api/products/${product.productId}/pdf`;
    } else {
      product.pdfDownloadUrl = null;
      this.pdfMap.delete(product.productId);
    }

    return this.repo.save(product);
  }

  update(id, incoming, imageFile, pdfFile) {
    const existing = this.findById(id);
    this.merge(existing, incoming);

    if (imageFile && imageFile.buffer && imageFile.buffer.length > 0) {
      existing.imageUrl = this.files.storeImage(id, imageFile);
    }
    if (pdfFile && pdfFile.buffer && pdfFile.buffer.length > 0) {
      const filename = this.files.storePdf(id, pdfFile);
      this.pdfMap.set(id, filename);
      existing.pdfDownloadUrl = `/api/products/${id}/pdf`;
    }
    return this.repo.save(existing);
  }

  delete(id) {
    this.findById(id); // 404 if missing
    this.files.deleteFileSafe(this.files.pdfsDir, this.pdfMap.get(id));
    this.pdfMap.delete(id);
    this.repo.deleteById(id);
  }

  pdfPath(id) {
    const filename = this.pdfMap.get(id);
    if (!filename) throw Errors.notFound(`PDF mapping not found for product: ${id}`);
    const full = this.files.loadPdf(filename);
    if (!full) throw Errors.notFound(`PDF file missing for product: ${id}`);
    return full;
  }

  merge(target, src) {
    if (!src) return;
    const fields = [
      'productName', 'price', 'featured', 'available', 'category', 'subCategory',
      'specificationFields', 'specificationValues', 'quickSpecs',
      'imageUrl', 'pdfDownloadUrl', 'productDescription',
    ];
    for (const f of fields) {
      if (src[f] !== undefined && src[f] !== null) target[f] = src[f];
    }
  }
}

module.exports = ProductService;