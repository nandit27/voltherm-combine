const crypto = require('crypto');
const { getDb } = require('../db/mongo');

// All repos use a single "products" collection, keyed by productId.
// We seed it from the local JSON file on first cold start so the demo data is present
// without requiring an explicit migration step.
class ProductRepositoryMongo {
  constructor(seedJsonPath) {
    this.seedJsonPath = seedJsonPath;
    this.collectionName = 'products';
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
          if (Array.isArray(seed) && seed.length > 0) {
            await col.insertMany(seed);
          }
        } catch (_) { /* seed file missing — fine */ }
      }
      this.seeded = true;
    }
    return col;
  }

  async list() { return (await this._col()).find({}).toArray(); }
  async featured() { return (await this._col()).find({ featured: true }).toArray(); }

  async findById(id) {
    return (await this._col()).findOne({ productId: id });
  }

  async save(product) {
    if (!product.productId) product.productId = `prod-${crypto.randomUUID()}`;
    const col = await this._col();
    await col.replaceOne({ productId: product.productId }, product, { upsert: true });
    return product;
  }

  async deleteById(id) {
    await (await this._col()).deleteOne({ productId: id });
  }
}

module.exports = ProductRepositoryMongo;