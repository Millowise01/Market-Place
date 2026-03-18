const Product = require('../models/Product');
const BaseController = require('./BaseController');

class ProductController extends BaseController {
    constructor() {
        super(Product);
    }

    async getByVendor(req, res) {
        try {
            const products = await Product.find({ vendor: req.params.vendorId });
            res.send(products);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new ProductController();