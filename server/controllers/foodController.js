const FoodLog = require('../models/FoodLog');
const { searchFoodUSDA, getFoodDetailsUSDA } = require('../services/usdaService');

// @desc    Search for food
// @route   GET /api/food/search?q=...
// @access  Private
const searchFood = async (req, res, next) => {
    try {
        const query = req.query.q;
        if (!query) {
            res.status(400);
            throw new Error('Please provide a search query');
        }

        const data = await searchFoodUSDA(query);

        // Map USDA search results to a simpler format
        const results = data.foods.map(food => ({
            fdcId: food.fdcId,
            description: food.description,
            brandOwner: food.brandOwner,
        }));

        res.json(results);
    } catch (error) {
        next(error);
    }
};

// @desc    Log a food entry
// @route   POST /api/food/log
// @access  Private
const logFood = async (req, res, next) => {
    try {
        const { fdcId, grams, date, mealType } = req.body;

        if (!fdcId || !grams || !date) {
            res.status(400);
            throw new Error('Please provide fdcId, grams, and date');
        }

        const foodInfo = await getFoodDetailsUSDA(fdcId);

        const calories = (foodInfo.caloriesPer100g / 100) * grams;
        const protein = (foodInfo.proteinPer100g / 100) * grams;
        const carbs = (foodInfo.carbsPer100g / 100) * grams;
        const fat = (foodInfo.fatPer100g / 100) * grams;

        const newLog = await FoodLog.create({
            userId: req.user._id,
            foodName: foodInfo.foodName,
            calories,
            protein,
            carbs,
            fat,
            grams,
            date,
            mealType: mealType || 'Breakfast'
        });

        // Streak logic
        const user = req.user;
        const today = new Date().toISOString().split('T')[0];

        if (user.lastLogDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (user.lastLogDate === yesterdayStr) {
                user.streak += 1;
            } else {
                user.streak = 1;
            }
            user.lastLogDate = today;
            await user.save();
        }

        res.status(201).json(newLog);
    } catch (error) {
        next(error);
    }
};

// @desc    Get food logs for a date
// @route   GET /api/food/logs?date=...
// @access  Private
const getLogs = async (req, res, next) => {
    try {
        const date = req.query.date;
        const logs = await FoodLog.find({ userId: req.user._id, date });
        res.json(logs);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a food log
// @route   DELETE /api/food/logs/:id
// @access  Private
const deleteLog = async (req, res, next) => {
    try {
        const log = await FoodLog.findById(req.params.id);

        if (!log) {
            res.status(404);
            throw new Error('Log not found');
        }

        if (log.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized');
        }

        await log.deleteOne();
        res.json({ message: 'Log removed' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    searchFood,
    logFood,
    getLogs,
    deleteLog
};
