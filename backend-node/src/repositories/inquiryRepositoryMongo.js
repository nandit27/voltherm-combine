const { getDb } = require('../db/mongo');

function generateInquiryId() {
  const now = new Date();
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  const ts = `${pad(now.getDate())}${pad(now.getMonth() + 1)}${now.getFullYear()}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  const suffix = 100 + Math.floor(Math.random() * 900);
  return `IN${ts}${suffix}`;
}

class InquiryRepositoryMongo {
  constructor() {
    this.collectionName = 'inquiries';
  }

  async _col() { return (await getDb()).collection(this.collectionName); }

  async list() { return (await this._col()).find({}).toArray(); }
  async findById(id) { return (await this._col()).findOne({ id }); }

  async save(inquiry) {
    if (!inquiry.id) {
      inquiry.id = generateInquiryId();
      inquiry.createdAt = new Date().toISOString();
    }
    const col = await this._col();
    await col.replaceOne({ id: inquiry.id }, inquiry, { upsert: true });
    return inquiry;
  }

  async deleteAllByIds(ids) {
    await (await this._col()).deleteMany({ id: { $in: ids } });
  }
}

module.exports = InquiryRepositoryMongo;