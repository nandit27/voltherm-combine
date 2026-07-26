const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildCertificateRouter({ service, upload }) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try { res.json(ok(await service.list())); } catch (e) { next(e); }
  });

  router.post('/', requireAuth, upload.single('image'), async (req, res, next) => {
    try {
      const created = await service.create(req.body.name, req.file);
      res.status(201).json(ok(created));
    } catch (e) { next(e); }
  });

  router.delete('/:id', requireAuth, async (req, res, next) => {
    try { await service.delete(req.params.id); res.json(ok('Certificate deleted successfully')); } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildCertificateRouter;