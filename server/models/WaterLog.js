const mongoose = require('mongoose');

const waterLogSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    amount: {
        type: Number,
        required: true,
        default: 0
    },
    date: {
        type: String, // YYYY-MM-DD
        required: true
    }
}, {
    timestamps: true
});

waterLogSchema.index({ userId: 1, date: 1 });

module.exports = mongoose.model('WaterLog', waterLogSchema);
