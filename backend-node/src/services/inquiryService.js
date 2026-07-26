const { Errors } = require('../utils/responses');

class InquiryService {
  constructor({ repository, emailService }) {
    this.repo = repository;
    this.email = emailService;
  }

  list() { return this.repo.list(); }
  findById(id) {
    const i = this.repo.findById(id);
    if (!i) throw Errors.notFound(`Inquiry not found with id: ${id}`);
    return i;
  }

  create(inquiry) {
    if (!inquiry.name || !inquiry.name.trim()) throw Errors.validation('Name is required');
    if (!inquiry.email || !inquiry.email.trim()) throw Errors.validation('Email is required');
    if (!inquiry.requirements || !inquiry.requirements.trim()) throw Errors.validation('Requirements are required');

    inquiry.status = 'new';
    const saved = this.repo.save(inquiry);

    // Don't fail the inquiry if email misbehaves — matches Java behaviour.
    if (this.email && this.email.isConfigured()) {
      Promise.resolve()
        .then(() => this.email.sendInquiryNotification(saved))
        .catch(e => console.warn('[inquiry] email send failed:', e.message));
    }
    return saved;
  }

  updateStatus(id, status) {
    if (!status || !status.trim()) throw Errors.badRequest('Status is required');
    const existing = this.findById(id);
    existing.status = status;
    return this.repo.save(existing);
  }

  deleteAll(ids) {
    if (!Array.isArray(ids) || ids.length === 0) {
      throw Errors.validation('At least one inquiry ID is required');
    }
    this.repo.deleteAllByIds(ids);
  }
}

module.exports = InquiryService;