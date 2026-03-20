const Sale = require('../models/Sale');
const BaseController = require('./BaseController');

class SaleController extends BaseController {
    constructor() {
        super(Sale);
    }

    getAll = async (req, res) => {
        try {
            const documents = await this.model.find({}).populate('vendor').populate('product');
            res.send(documents);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    getById = async (req, res) => {
        try {
            const document = await this.model.findById(req.params.id).populate('vendor').populate('product');
            if (!document) {
                return res.status(404).send();
            }
            res.send(document);
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = new SaleController();