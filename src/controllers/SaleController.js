const Sale = require('../models/Sale');

class SaleController {
    async create(req, res) {
        try {
            const sale = new Sale(req.body);
            await sale.save();
            res.status(201).send(sale);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    async getAll(req, res) {
        try {
            const sales = await Sale.find({}).populate('vendor').populate('product');
            res.send(sales);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async getById(req, res) {
        try {
            const sale = await Sale.findById(req.params.id).populate('vendor').populate('product');
            if (!sale) {
                return res.status(404).send();
            }
            res.send(sale);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    async update(req, res) {
        try {
            const sale = await Sale.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!sale) {
                return res.status(404).send();
            }
            res.send(sale);
        } catch (error) {
            res.status(400).send(error);
        }
    }

    async delete(req, res) {
        try {
            const sale = await Sale.findByIdAndDelete(req.params.id);
            if (!sale) {
                return res.status(404).send();
            }
            res.send(sale);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new SaleController();