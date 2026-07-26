const { MongoClient } = require('mongodb');

let client = null;
let db = null;

// ponytail: single shared connection, lazy-init on first call. Cold-start cost is one connect.
// On Vercel serverless this survives across invocations in the same instance.
async function getDb() {
  if (db) return db;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  const dbName = process.env.MONGODB_DB || 'voltherm';
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  db = client.db(dbName);
  return db;
}

async function close() {
  if (client) { await client.close(); client = null; db = null; }
}

module.exports = { getDb, close };