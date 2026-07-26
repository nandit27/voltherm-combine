const crypto = require('crypto');
const { Errors } = require('../utils/responses');

class ProductService {
  constructor({ repository, fileService }) {
    this.repo = repository;
    this.files = fileService;
    // productId -> stored pdf filename (mirrors the static pdfFileMap in Java).
    // Lives in memory; on serverless cold starts this resets, which means existing
    // pdfDownloadUrl links may 404 until the next time that product is updated with
    // a fresh PDF. Acceptable tradeoff for the storage simplicity — see README.
    this.pdfMap = new Map();
  }

  async list() { return await this.repo.list(); }
  async featured() { return await this.repo.featured(); }

  async findById(id) {
    const p = await this.repo.findById(id);
    if (!p) throw Errors.notFound(`Product not found: ${id}`);
    return p;
  }

  async create(product, imageFile, pdfFile) {
    if (!product.productId) {
      product.productId = `prod-${crypto.randomUUID()}`;
    } else if (await this.repo.findById(product.productId)) {
      throw Errors.badRequest('productId must be unique');
    }

    if (imageFile && imageFile.buffer && imageFile.buffer.length > 0) {
      product.imageUrl = await this.files.storeImage(product.productId, imageFile);
    } else if (!product.imageUrl) {
      throw Errors.badRequest('Image is required for new product');
    }

    if (pdfFile && pdfFile.buffer && pdfFile.buffer.length > 0) {
      const filename = await this.files.storePdf(product.productId, pdfFile);
      this.pdfMap.set(product.productId, filename);
      product.pdfDownloadUrl = `/api/products/${product.productId}/pdf`;
    } else {
      product.pdfDownloadUrl = null;
      this.pdfMap.delete(product.productId);
    }

    return await this.repo.save(product);
  }

  async update(id, incoming, imageFile, pdfFile) {
    const existing = await this.findById(id);
    this.merge(existing, incoming);

    if (imageFile && imageFile.buffer && imageFile.buffer.length > 0) {
      existing.imageUrl = await this.files.storeImage(id, imageFile);
    }
    if (pdfFile && pdfFile.buffer && pdfFile.buffer.length > 0) {
      const filename = await this.files.storePdf(id, pdfFile);
      this.pdfMap.set(id, filename);
      existing.pdfDownloadUrl = `/api/products/${id}/pdf`;
    }
    return await this.repo.save(existing);
  }

  async delete(id) {
    await this.findById(id);
    const pdfName = this.pdfMap.get(id);
    // pdfs bucket name when gridfs, pdfsDir when local — handled inside deleteFile.
    await this.files.deleteFile(this.files.mode === 'gridfs' ? 'pdfs' : this.files.pdfsDir, pdfName);
    this.pdfMap.delete(id);
    await this.repo.deleteById(id);
  }

  async pdfStream(id) {
    const filename = this.pdfMap.get(id);
    if (!filename) throw Errors.notFound(`PDF mapping not found for product: ${id}`);
    const stream = await this.files.loadPdfStream(filename);
    if (!stream) throw Errors.notFound(`PDF file missing for product: ${id}`);
    return stream;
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