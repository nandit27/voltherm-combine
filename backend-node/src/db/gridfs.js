const { getDb } = require('../db/mongo');
const { GridFSBucket } = require('mongodb');

// ponytail: single bucket per bucketName. Resolved lazily, cached for warm invocations.
const buckets = new Map();

async function getBucket(name) {
  if (buckets.has(name)) return buckets.get(name);
  const db = await getDb();
  const bucket = new GridFSBucket(db, { bucketName: name });
  buckets.set(name, bucket);
  return bucket;
}

async function store(bucketName, filename, buffer, contentType) {
  const bucket = await getBucket(bucketName);
  return new Promise((resolve, reject) => {
    const stream = bucket.openUploadStream(filename, { contentType });
    stream.on('error', reject);
    stream.on('finish', () => resolve(stream.id.toString()));
    stream.end(buffer);
  });
}

async function openDownloadStream(bucketName, filename) {
  const bucket = await getBucket(bucketName);
  const files = await bucket.find({ filename }).limit(1).toArray();
  if (files.length === 0) return null;
  return bucket.openDownloadStreamByName(filename);
}

async function deleteByFilename(bucketName, filename) {
  if (!filename) return;
  const bucket = await getBucket(bucketName);
  try { await bucket.delete(filename); } catch (_) { /* ignore */ }
}

module.exports = { store, openDownloadStream, deleteByFilename };