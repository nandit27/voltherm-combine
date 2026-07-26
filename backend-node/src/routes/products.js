const express = require('express');
const path = require('path');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildProductRouter({ service, upload, imagesDir }) {
  const router = express.Router();

  router.get('/', (req, res, next) => {
    try { res.json(ok(service.list())); } catch (e) { next(e); }
  });

  router.get('/featured', (req, res, next) => {
    try { res.json(ok(service.featured())); } catch (e) { next(e); }
  });

  router.get('/:productId', (req, res, next) => {
    try { res.json(ok(service.findById(req.params.productId))); } catch (e) { next(e); }
  });

  router.get('/:productId/pdf', (req, res, next) => {
    try {
      const filePath = service.pdfPath(req.params.productId);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${req.params.productId}.pdf"`);
      res.sendFile(filePath);
    } catch (e) { next(e); }
  });

  // Create product — multipart: product (JSON string), image (required), pdf (optional)
  router.post('/', requireAuth, upload.fields([{ name: 'image' }, { name: 'pdf' }]), (req, res, next) => {
    try {
      const product = JSON.parse(req.body.product || '{}');
      const imageFile = (req.files && req.files.image && req.files.image[0]) || null;
      const pdfFile = (req.files && req.files.pdf && req.files.pdf[0]) || null;
      const created = service.create(product, imageFile, pdfFile);
      res.status(201).json(ok(created));
    } catch (e) { next(e); }
  });

  router.put('/:productId', requireAuth, upload.fields([{ name: 'image' }, { name: 'pdf' }]), (req, res, next) => {
    try {
      const product = JSON.parse(req.body.product || '{}');
      const imageFile = (req.files && req.files.image && req.files.image[0]) || null;
      const pdfFile = (req.files && req.files.pdf && req.files.pdf[0]) || null;
      const updated = service.update(req.params.productId, product, imageFile, pdfFile);
      res.json(ok(updated));
    } catch (e) { next(e); }
  });

  router.delete('/:productId', requireAuth, (req, res, next) => {
    try { service.delete(req.params.productId); res.json(ok('Product deleted')); } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildProductRouter;