const crypto = require('crypto');
const { Errors } = require('../utils/responses');

class CertificateService {
  constructor({ repository, fileService }) {
    this.repo = repository;
    this.files = fileService;
  }

  list() { return this.repo.list(); }

  findById(id) {
    const c = this.repo.findById(id);
    if (!c) throw Errors.notFound(`Certificate not found with id: ${id}`);
    return c;
  }

  create(name, imageFile) {
    if (!name || !name.trim()) throw Errors.validation('Certificate name is required');
    if (!imageFile) throw Errors.badRequest('Certificate image is required');

    const cert = { id: crypto.randomUUID(), name };
    cert.imageUrl = this.files.storeImage(cert.id, imageFile);
    return this.repo.save(cert);
  }

  delete(id) {
    this.findById(id);
    this.repo.deleteById(id);
  }
}

module.exports = CertificateService;