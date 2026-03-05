const mongoose = require('mongoose');

const cachedFoodSchema = mongoose.Schema({
    foodId: {
        type: String,
        required: true,
        unique: true
    },
    foodName: {
        type: String,
        required: true
    },
    caloriesPer100g: {
        type: Number,
        required: true
    },
    proteinPer100g: {
        type: Number,
        required: true
    },
    carbsPer100g: {
        type: Number,
        required: true
    },
    fatPer100g: {
        type: Number,
        required: true
    },
    rawApiResponse: {
        type: Object,
        required: true
    }
}, {
    timestamps: true
});

// Adding index
cachedFoodSchema.index({ foodName: 1 });

module.exports = mongoose.model('CachedFood', cachedFoodSchema);
