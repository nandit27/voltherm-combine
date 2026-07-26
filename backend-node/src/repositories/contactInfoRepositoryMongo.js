const { getDb } = require('../db/mongo');

// Singleton document inside the collection, matched by { singleton: true }.
// Saves just upsert into the one and only record.
class ContactInfoRepositoryMongo {
  constructor(seedJsonPath) {
    this.seedJsonPath = seedJsonPath;
    this.collectionName = 'contact_info';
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
          if (seed && typeof seed === 'object') {
            await col.insertOne({ ...seed, singleton: true });
          }
        } catch (_) {}
      }
      this.seeded = true;
    }
    return col;
  }

  async get() {
    const doc = await (await this._col()).findOne({ singleton: true });
    if (!doc) return null;
    const { singleton, _id, ...rest } = doc;
    return rest;
  }

  async save(info) {
    const col = await this._col();
    await col.replaceOne({ singleton: true }, { ...info, singleton: true }, { upsert: true });
    return info;
  }
}

module.exports = ContactInfoRepositoryMongo;