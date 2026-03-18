const Stall = require('../models/Stall');

class StallController {
    async create(req, res) {
        try {
            const stall = new Stall(req.body);
            await stall.save();
            res.status(201).send(stall);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    async getAll(req, res) {
        try {
            const stalls = await Stall.find({}).populate('market').populate('vendor');
            res.send(stalls);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async getById(req, res) {
        try {
            const stall = await Stall.findById(req.params.id).populate('market').populate('vendor');
            if (!stall) {
                return res.status(404).send();
            }
            res.send(stall);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async update(req, res) {
        try {
            const stall = await Stall.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!stall) {
                return res.status(404).send();
            }
            res.send(stall);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    async delete(req, res) {
        try {
            const stall = await Stall.findByIdAndDelete(req.params.id);
            if (!stall) {
                return res.status(404).send();
            }
            res.send(stall);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async getByMarket(req, res) {
        try {
            const stalls = await Stall.find({ market: req.params.marketId }).populate('market').populate('vendor');
            res.send(stalls);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new StallController();