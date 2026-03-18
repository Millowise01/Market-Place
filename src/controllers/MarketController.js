const Market = require('../models/Market');

class MarketController {
    async create(req, res) {
        try {
            const market = new Market(req.body);
            await market.save();
            res.status(201).send(market);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    async getAll(req, res) {
        try {
            const markets = await Market.find({});
            res.send(markets);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async getById(req, res) {
        try {
            const market = await Market.findById(req.params.id);
            if (!market) {
                return res.status(404).send();
            }
            res.send(market);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async update(req, res) {
        try {
            const market = await Market.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!market) {
                return res.status(404).send();
            }
            res.send(market);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    async delete(req, res) {
        try {
            const market = await Market.findByIdAndDelete(req.params.id);
            if (!market) {
                return res.status(404).send();
            }
            res.send(market);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new MarketController();