const { Errors } = require('../utils/responses');

class InquiryService {
  constructor({ repository, emailService }) {
    this.repo = repository;
    this.email = emailService;
  }

  async list() { return await this.repo.list(); }
  async findById(id) {
    const i = await this.repo.findById(id);
    if (!i) throw Errors.notFound(`Inquiry not found with id: ${id}`);
    return i;
  }

  async create(inquiry) {
    if (!inquiry.name || !inquiry.name.trim()) throw Errors.validation('Name is required');
    if (!inquiry.email || !inquiry.email.trim()) throw Errors.validation('Email is required');
    if (!inquiry.requirements || !inquiry.requirements.trim()) throw Errors.validation('Requirements are required');

    inquiry.status = 'new';
    const saved = await this.repo.save(inquiry);

    if (this.email && this.email.isConfigured()) {
      Promise.resolve()
        .then(() => this.email.sendInquiryNotification(saved))
        .catch(e => console.warn('[inquiry] email send failed:', e.message));
    }
    return saved;
  }

  async updateStatus(id, status) {
    if (!status || !status.trim()) throw Errors.badRequest('Status is required');
    const existing = await this.findById(id);
    existing.status = status;
    return await this.repo.save(existing);
  }

  async deleteAll(ids) {
    if (!Array.isArray(ids) || ids.length === 0) {
      throw Errors.validation('At least one inquiry ID is required');
    }
    await this.repo.deleteAllByIds(ids);
  }
}

module.exports = InquiryService;