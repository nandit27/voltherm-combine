const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildInquiryRouter({ service }) {
  const router = express.Router();

  router.post('/', (req, res, next) => {
    try {
      const created = service.create(req.body || {});
      res.status(201).json(ok(created));
    } catch (e) { next(e); }
  });

  router.get('/', requireAuth, (req, res, next) => {
    try { res.json(ok(service.list())); } catch (e) { next(e); }
  });

  router.patch('/:id/status', requireAuth, (req, res, next) => {
    try {
      const updated = service.updateStatus(req.params.id, (req.body || {}).status);
      res.json(ok(updated));
    } catch (e) { next(e); }
  });

  router.delete('/', requireAuth, (req, res, next) => {
    try {
      const ids = (req.body || {}).ids;
      service.deleteAll(ids);
      res.json(ok('Inquiries deleted successfully'));
    } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildInquiryRouter;