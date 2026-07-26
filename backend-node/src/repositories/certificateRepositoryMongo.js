const crypto = require('crypto');
const { getDb } = require('../db/mongo');

class CertificateRepositoryMongo {
  constructor(seedJsonPath) {
    this.seedJsonPath = seedJsonPath;
    this.collectionName = 'certificates';
    this.seeded = false;
  }

  async _col() {
    const db = await getDb();
    const col = db.collection(this.collectionName);
    if (!this.seeded) {
      const count = await col.estimatedDocumentCount();
      if (count === 0 && this.seedJsonPath) {
        try {
          const fs = require('fs');
          const seed = JSON.parse(fs.readFileSync(this.seedJsonPath, 'utf8'));
          if (Array.isArray(seed) && seed.length > 0) await col.insertMany(seed);
        } catch (_) {}
      }
      this.seeded = true;
    }
    return col;
  }

  async list() { return (await this._col()).find({}).toArray(); }
  async findById(id) { return (await this._col()).findOne({ id }); }
  async save(c) {
    if (!c.id) c.id = crypto.randomUUID();
    const col = await this._col();
    await col.replaceOne({ id: c.id }, c, { upsert: true });
    return c;
  }
  async deleteById(id) { await (await this._col()).deleteOne({ id }); }
}

module.exports = CertificateRepositoryMongo;