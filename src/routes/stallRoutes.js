const express = require('express');
const router = express.Router();
const stallController = require('../controllers/StallController');

// GET /api/stalls
router.get('/', stallController.getAll);

// POST /api/stalls
router.post('/', stallController.create);

// GET /api/stalls/:id
router.get('/:id', stallController.getById);

// PUT /api/stalls/:id
router.put('/:id', stallController.update);

// DELETE /api/stalls/:id
router.delete('/:id', stallController.delete);

// GET /api/markets/:marketId/stalls
router.get('/market/:marketId', stallController.getByMarket);

module.exports = router;