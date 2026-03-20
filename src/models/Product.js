const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema({
    vendor: {
        type: Schema.Types.ObjectId,
        ref: 'Vendor',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    category: {
        type: String
    },
    price: {
        type: Number,
        required: true,
        min: [0, 'Price must be a positive number']
    },
    stockQuantity: {
        type: Number,
        required: true,
        min: [0, 'Stock quantity cannot be negative']
    },
    unit: {
        type: String
    },
    productType: {
        type: String,
        enum: ['Perishable', 'Electronic', 'Fashion', 'General'],
        default: 'General'
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);