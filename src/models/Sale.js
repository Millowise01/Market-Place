const mongoose = require('mongoose');
const { Schema } = mongoose;

const saleSchema = new Schema({
    vendor: {
        type: Schema.Types.ObjectId,
        ref: 'Vendor',
        required: true
    },
    product: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantitySold: {
        type: Number,
        required: true,
        min: [1, 'Quantity sold must be at least 1']
    },
    unitPrice: {
        type: Number,
        required: true
    },
    totalAmount: {
        type: Number
    },
    saleDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Pre-save hook to calculate totalAmount
saleSchema.pre('save', function() {
    if (this.isNew || this.isModified('quantitySold') || this.isModified('unitPrice')) {
        this.totalAmount = this.quantitySold * this.unitPrice;
    }
});

module.exports = mongoose.model('Sale', saleSchema);