const mongoose = require('mongoose');

const foodLogSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    foodName: {
        type: String,
        required: true
    },
    calories: {
        type: Number,
        required: true
    },
    protein: {
        type: Number,
        required: true
    },
    carbs: {
        type: Number,
        required: true
    },
    fat: {
        type: Number,
        required: true
    },
    grams: {
        type: Number,
        required: true
    },
    date: {
        type: String, // YYYY-MM-DD for easy querying
        required: true
    },
    mealType: {
        type: String,
        required: true,
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
        default: 'Breakfast'
    }
}, {
    timestamps: true
});

// Adding indexes
foodLogSchema.index({ userId: 1, date: 1 });
foodLogSchema.index({ foodName: 1 });

module.exports = mongoose.model('FoodLog', foodLogSchema);
