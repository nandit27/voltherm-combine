const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildContactInfoRouter({ service }) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try { res.json(ok(await service.get())); } catch (e) { next(e); }
  });

  router.put('/', requireAuth, async (req, res, next) => {
    try { res.json(ok(await service.update(req.body || {}))); } catch (e) { next(e); }
  });

  router.post('/offices', requireAuth, async (req, res, next) => {
    try { res.status(201).json(ok(await service.addOffice(req.body || {}))); } catch (e) { next(e); }
  });

  router.put('/offices/:branchId', requireAuth, async (req, res, next) => {
    try { res.json(ok(await service.updateOffice(req.params.branchId, req.body || {}))); } catch (e) { next(e); }
  });

  router.delete('/offices/:branchId', requireAuth, async (req, res, next) => {
    try { await service.deleteOffice(req.params.branchId); res.json(ok('Office deleted successfully')); } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildContactInfoRouter;