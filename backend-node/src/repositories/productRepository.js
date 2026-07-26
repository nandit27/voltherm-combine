const crypto = require('crypto');
const JsonStore = require('../utils/jsonStore');

class ProductRepository {
  constructor(filePath) {
    this.store = new JsonStore(filePath, []);
  }

  list() { return [...this.store.get()]; }

  featured() { return this.list().filter(p => p.featured); }

  findById(id) { return this.list().find(p => p.productId === id) || null; }

  save(product) {
    if (!product.productId) product.productId = `prod-${crypto.randomUUID()}`;
    const all = this.list().filter(p => p.productId !== product.productId);
    all.push(product);
    this.store.set(all);
    return product;
  }

  deleteById(id) {
    const all = this.list().filter(p => p.productId !== id);
    this.store.set(all);
  }
}

module.exports = ProductRepository;