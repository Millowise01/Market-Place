const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/AnalyticsController');
const cache = require('../utils/cache');

// GET /api/analytics/top-vendors
router.get('/top-vendors', cache('top-vendors'), analyticsController.topVendors);

// GET /api/analytics/low-stock-products
router.get('/low-stock-products', cache('low-stock-products'), analyticsController.lowStockProducts);

// GET /api/analytics/revenue-by-city
router.get('/revenue-by-city', cache('revenue-by-city'), analyticsController.revenueByCity);

// GET /api/analytics/top-selling-products
router.get('/top-selling-products', cache('top-selling-products'), analyticsController.topSellingProducts);

module.exports = router;
