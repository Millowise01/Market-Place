const mongoose = require('mongoose');
const { Schema } = mongoose;

const vendorSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String
    },
    city: {
        type: String,
        required: true,
        enum: ['Kigali', 'Lagos', 'Nairobi']
    },
    businessType: {
        type: String
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'suspended'],
        default: 'active'
    }
}, { timestamps: true });

module.exports = mongoose.model('Vendor', vendorSchema);