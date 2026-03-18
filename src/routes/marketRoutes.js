const express = require('express');
const router = express.Router();
const marketController = require('../controllers/MarketController');

// GET /api/markets
router.get('/', marketController.getAll);

// POST /api/markets
router.post('/', marketController.create);

// GET /api/markets/:id
router.get('/:id', marketController.getById);

// PUT /api/markets/:id
router.put('/:id', marketController.update);

// DELETE /api/markets/:id
router.delete('/:id', marketController.delete);

module.exports = router;