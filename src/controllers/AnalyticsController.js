const Vendor = require('../models/Vendor');
const Product = require('../models/Product');
const Sale = require('../models/Sale');

class AnalyticsController {
    topVendors = async (req, res) => {
        try {
            const topVendors = await Sale.aggregate([
                { $group: { _id: '$vendor', totalSales: { $sum: '$totalAmount' } } },
                { $sort: { totalSales: -1 } },
                { $limit: 5 },
                { $lookup: { from: 'vendors', localField: '_id', foreignField: '_id', as: 'vendor' } },
                { $unwind: '$vendor' }
            ]);
            res.send(topVendors);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    lowStockProducts = async (req, res) => {
        try {
            const lowStockProducts = await Product.find({ stockQuantity: { $lt: 10 } });
            res.send(lowStockProducts);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    revenueByCity = async (req, res) => {
        try {
            const revenueByCity = await Sale.aggregate([
                { $lookup: { from: 'vendors', localField: 'vendor', foreignField: '_id', as: 'vendor' } },
                { $unwind: '$vendor' },
                { $group: { _id: '$vendor.city', totalRevenue: { $sum: '$totalAmount' } } }
            ]);
            res.send(revenueByCity);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    topSellingProducts = async (req, res) => {
        try {
            const topSellingProducts = await Sale.aggregate([
                { $group: { _id: '$product', totalQuantity: { $sum: '$quantitySold' } } },
                { $sort: { totalQuantity: -1 } },
                { $limit: 5 },
                { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
                { $unwind: '$product' }
            ]);
            res.send(topSellingProducts);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new AnalyticsController();
