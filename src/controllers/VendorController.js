const Vendor = require('../models/Vendor');
const BaseController = require('./BaseController');

class VendorController extends BaseController {
    constructor() {
        super(Vendor);
    }
}

module.exports = new VendorController();