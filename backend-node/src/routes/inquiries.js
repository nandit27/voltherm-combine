const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildInquiryRouter({ service }) {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const created = await service.create(req.body || {});
      res.status(201).json(ok(created));
    } catch (e) { next(e); }
  });

  router.get('/', requireAuth, async (req, res, next) => {
    try { res.json(ok(await service.list())); } catch (e) { next(e); }
  });

  router.patch('/:id/status', requireAuth, async (req, res, next) => {
    try {
      const updated = await service.updateStatus(req.params.id, (req.body || {}).status);
      res.json(ok(updated));
    } catch (e) { next(e); }
  });

  router.delete('/', requireAuth, async (req, res, next) => {
    try {
      const ids = (req.body || {}).ids;
      await service.deleteAll(ids);
      res.json(ok('Inquiries deleted successfully'));
    } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildInquiryRouter;