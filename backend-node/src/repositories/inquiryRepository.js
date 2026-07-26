const JsonStore = require('../utils/jsonStore');

// Generates the same shape as Java: IN<ddMMYYYYHHmmss><xxx> (xxx=100..999)
function generateInquiryId() {
  const now = new Date();
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  const ts = `${pad(now.getDate())}${pad(now.getMonth() + 1)}${now.getFullYear()}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  const suffix = 100 + Math.floor(Math.random() * 900);
  return `IN${ts}${suffix}`;
}

class InquiryRepository {
  constructor(filePath) {
    this.store = new JsonStore(filePath, []);
  }
  list() { return [...this.store.get()]; }
  findById(id) { return this.list().find(i => i.id === id) || null; }
  save(inquiry) {
    if (!inquiry.id) {
      inquiry.id = generateInquiryId();
      inquiry.createdAt = new Date().toISOString();
    }
    const all = this.list().filter(i => i.id !== inquiry.id);
    all.push(inquiry);
    this.store.set(all);
    return inquiry;
  }
  deleteAllByIds(ids) {
    const set = new Set(ids);
    this.store.set(this.list().filter(i => !set.has(i.id)));
  }
}

module.exports = InquiryRepository;