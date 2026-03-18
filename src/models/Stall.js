const mongoose = require('mongoose');
const { Schema } = mongoose;

const stallSchema = new Schema({
    market: {
        type: Schema.Types.ObjectId,
        ref: 'Market',
        required: true
    },
    vendor: {
        type: Schema.Types.ObjectId,
        ref: 'Vendor'
    },
    stallNumber: {
        type: String,
        required: true
    }
}, { timestamps: true });

// Ensure a stall number is unique within a market
stallSchema.index({ market: 1, stallNumber: 1 }, { unique: true });

module.exports = mongoose.model('Stall', stallSchema);