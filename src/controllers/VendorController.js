const Vendor = require('../models/Vendor');
const BaseController = require('./BaseController');
const redisClient = require('../config/redis');

class VendorController extends BaseController {
    constructor() {
        super(Vendor);
    }

    create = async (req, res) => {
        try {
            const document = new this.model(req.body);
            await document.save();
            if (redisClient.isReady) {
                try {
                    await redisClient.del('vendors');
                } catch (err) {
                    console.error('Redis del error:', err);
                }
            }
            res.status(201).send(document);
        } catch (error) {
            res.status(400).send(error);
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
                    await redisClient.del('vendors');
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
                    await redisClient.del('vendors');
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

module.exports = new VendorController();