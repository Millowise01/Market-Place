const express = require('express');
const router = express.Router();
const saleController = require('../controllers/SaleController');

// GET /api/sales
router.get('/', saleController.getAll);

// POST /api/sales
router.post('/', saleController.create);

// GET /api/sales/:id
router.get('/:id', saleController.getById);

// PUT /api/sales/:id
router.put('/:id', saleController.update);

// DELETE /api/sales/:id
router.delete('/:id', saleController.delete);

module.exports = router;