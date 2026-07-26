const crypto = require('crypto');
const { Errors } = require('../utils/responses');

class CertificateService {
  constructor({ repository, fileService }) {
    this.repo = repository;
    this.files = fileService;
  }

  async list() { return await this.repo.list(); }

  async findById(id) {
    const c = await this.repo.findById(id);
    if (!c) throw Errors.notFound(`Certificate not found with id: ${id}`);
    return c;
  }

  async create(name, imageFile) {
    if (!name || !name.trim()) throw Errors.validation('Certificate name is required');
    if (!imageFile) throw Errors.badRequest('Certificate image is required');

    const cert = { id: crypto.randomUUID(), name };
    cert.imageUrl = await this.files.storeImage(cert.id, imageFile);
    return await this.repo.save(cert);
  }

  async delete(id) {
    await this.findById(id);
    await this.repo.deleteById(id);
  }
}

module.exports = CertificateService;