const mongoose = require('mongoose');

const weightLogSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    weight: {
        type: Number,
        required: true
    },
    date: {
        type: String, // YYYY-MM-DD
        required: true
    }
}, {
    timestamps: true
});

weightLogSchema.index({ userId: 1, date: 1 });

module.exports = mongoose.model('WeightLog', weightLogSchema);
