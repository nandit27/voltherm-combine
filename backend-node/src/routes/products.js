const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildProductRouter({ service, upload }) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try { res.json(ok(await service.list())); } catch (e) { next(e); }
  });

  router.get('/featured', async (req, res, next) => {
    try { res.json(ok(await service.featured())); } catch (e) { next(e); }
  });

  router.get('/:productId', async (req, res, next) => {
    try { res.json(ok(await service.findById(req.params.productId))); } catch (e) { next(e); }
  });

  router.get('/:productId/pdf', async (req, res, next) => {
    try {
      const stream = await service.pdfStream(req.params.productId);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${req.params.productId}.pdf"`);
      stream.on('error', next);
      stream.pipe(res);
    } catch (e) { next(e); }
  });

  router.post('/', requireAuth, upload.fields([{ name: 'image' }, { name: 'pdf' }]), async (req, res, next) => {
    try {
      const product = JSON.parse(req.body.product || '{}');
      const imageFile = (req.files && req.files.image && req.files.image[0]) || null;
      const pdfFile = (req.files && req.files.pdf && req.files.pdf[0]) || null;
      const created = await service.create(product, imageFile, pdfFile);
      res.status(201).json(ok(created));
    } catch (e) { next(e); }
  });

  router.put('/:productId', requireAuth, upload.fields([{ name: 'image' }, { name: 'pdf' }]), async (req, res, next) => {
    try {
      const product = JSON.parse(req.body.product || '{}');
      const imageFile = (req.files && req.files.image && req.files.image[0]) || null;
      const pdfFile = (req.files && req.files.pdf && req.files.pdf[0]) || null;
      const updated = await service.update(req.params.productId, product, imageFile, pdfFile);
      res.json(ok(updated));
    } catch (e) { next(e); }
  });

  router.delete('/:productId', requireAuth, async (req, res, next) => {
    try { await service.delete(req.params.productId); res.json(ok('Product deleted')); } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildProductRouter;