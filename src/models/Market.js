const mongoose = require('mongoose');
const { Schema } = mongoose;

const marketSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    locationDescription: {
        type: String
    },
    operatingHours: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Market', marketSchema);