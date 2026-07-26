const crypto = require('crypto');
const JsonStore = require('../utils/jsonStore');

class CertificateRepository {
  constructor(filePath) {
    this.store = new JsonStore(filePath, []);
  }
  list() { return [...this.store.get()]; }
  findById(id) { return this.list().find(c => c.id === id) || null; }
  save(c) {
    if (!c.id) c.id = crypto.randomUUID();
    const all = this.list().filter(x => x.id !== c.id);
    all.push(c);
    this.store.set(all);
    return c;
  }
  deleteById(id) {
    this.store.set(this.list().filter(c => c.id !== id));
  }
}

module.exports = CertificateRepository;