const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/VendorController');

// GET /api/vendors
router.get('/', vendorController.getAll);

// POST /api/vendors
router.post('/', vendorController.create);

// GET /api/vendors/:id
router.get('/:id', vendorController.getById);

// PUT /api/vendors/:id
router.put('/:id', vendorController.update);

// DELETE /api/vendors/:id
router.delete('/:id', vendorController.delete);

module.exports = router;