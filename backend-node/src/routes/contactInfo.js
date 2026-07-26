const express = require('express');
const { ok } = require('../utils/responses');
const { requireAuth } = require('../middleware/auth');

function buildContactInfoRouter({ service }) {
  const router = express.Router();

  router.get('/', (req, res, next) => {
    try { res.json(ok(service.get())); } catch (e) { next(e); }
  });

  router.put('/', requireAuth, (req, res, next) => {
    try { res.json(ok(service.update(req.body || {}))); } catch (e) { next(e); }
  });

  router.post('/offices', requireAuth, (req, res, next) => {
    try { res.status(201).json(ok(service.addOffice(req.body || {}))); } catch (e) { next(e); }
  });

  router.put('/offices/:branchId', requireAuth, (req, res, next) => {
    try { res.json(ok(service.updateOffice(req.params.branchId, req.body || {}))); } catch (e) { next(e); }
  });

  router.delete('/offices/:branchId', requireAuth, (req, res, next) => {
    try { service.deleteOffice(req.params.branchId); res.json(ok('Office deleted successfully')); } catch (e) { next(e); }
  });

  return router;
}

module.exports = buildContactInfoRouter;