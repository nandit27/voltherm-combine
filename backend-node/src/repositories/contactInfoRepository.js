const crypto = require('crypto');
const JsonStore = require('../utils/jsonStore');

class ContactInfoRepository {
  constructor(filePath) {
    this.store = new JsonStore(filePath, null);
  }
  get() { return this.store.get(); }
  save(info) {
    if (!info.id) info.id = crypto.randomUUID();
    this.store.set(info);
    return info;
  }
}

module.exports = ContactInfoRepository;