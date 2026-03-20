const Product = require('../models/Product');
const BaseController = require('./BaseController');
const { createProduct } = require('../services/productService');
const redisClient = require('../config/redis');

class ProductController extends BaseController {
    constructor() {
        super(Product);
    }

    create = async (req, res) => {
        try {
            const document = new this.model(req.body);
            await document.save();
            if (redisClient.isReady) {
                try {
                    await redisClient.del('products');
                } catch (err) {
                    console.error('Redis del error:', err);
                }
            }
            res.status(201).send(document);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    getByVendor = async (req, res) => {
        try {
            const products = await Product.find({ vendor: req.params.vendorId });
            res.send(products);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    getProductDetails = async (req, res) => {
        try {
            const product = await this.model.findById(req.params.id);
            if (!product) {
                return res.status(404).send();
            }
            const productInstance = createProduct(product);
            res.send({
                ...product.toObject(),
                handlingInstructions: productInstance.getHandlingInstructions(),
                inventoryWarning: productInstance.getInventoryWarning()
            });
        } catch (error) {
            res.status(500).send(error);
        }
    }

    update = async (req, res) => {
        try {
            const document = await this.model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!document) {
                return res.status(404).send();
            }
            if (redisClient.isReady) {
                try {
                    await redisClient.del('products');
                } catch (err) {
                    console.error('Redis del error:', err);
                }
            }
            res.send(document);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    delete = async (req, res) => {
        try {
            const document = await this.model.findByIdAndDelete(req.params.id);
            if (!document) {
                return res.status(404).send();
            }
            if (redisClient.isReady) {
                try {
                    await redisClient.del('products');
                } catch (err) {
                    console.error('Redis del error:', err);
                }
            }
            res.send(document);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new ProductController();