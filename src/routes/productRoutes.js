const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductController');
const cache = require('../utils/cache');

// GET /api/products
router.get('/', cache('products'), productController.getAll);

// POST /api/products
router.post('/', productController.create);

// GET /api/products/:id
router.get('/:id', productController.getById);

// GET /api/products/:id/details
router.get('/:id/details', productController.getProductDetails);

// PUT /api/products/:id
router.put('/:id', productController.update);

// DELETE /api/products/:id
router.delete('/:id', productController.delete);

// GET /api/vendors/:vendorId/products
router.get('/vendor/:vendorId', productController.getByVendor);

module.exports = router;