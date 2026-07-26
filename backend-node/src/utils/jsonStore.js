const fs = require('fs');
const path = require('path');

// Reads/parses JSON once, exposes a typed accessor, persists back atomically.
// ponytail: in-memory cache + on-write persistence, mirrors the Java repositories.
// Single process, no concurrency control beyond Node's single-threaded fs.writeFileSync.
class JsonStore {
  constructor(filePath, defaultValue) {
    this.filePath = filePath;
    this.defaultValue = defaultValue;
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8').trim();
      try {
        this.data = raw ? JSON.parse(raw) : defaultValue;
      } catch (e) {
        throw new Error(`Failed to parse ${filePath}: ${e.message}`);
      }
    } else {
      this.data = defaultValue;
      this.persist();
    }
  }

  get() { return this.data; }

  set(data) {
    this.data = data;
    this.persist();
    return data;
  }

  persist() {
    const tmp = `${this.filePath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.data, null, 2));
    fs.renameSync(tmp, this.filePath);
  }
}

module.exports = JsonStore;