const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildCertificateRouter({ service, upload }) {
  const router = express.Router();

  router.get('/', (req, res, next) => {
    try { res.json(ok(service.list())); } catch (e) { next(e); }
  });

  router.post('/', requireAuth, upload.single('image'), (req, res, next) => {
    try {
      const created = service.create(req.body.name, req.file);
      res.status(201).json(ok(created));
    } catch (e) { next(e); }
  });

  router.delete('/:id', requireAuth, (req, res, next) => {
    try { service.delete(req.params.id); res.json(ok('Certificate deleted successfully')); } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildCertificateRouter;