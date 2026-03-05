const FoodLog = require('../models/FoodLog');

// @desc    Get aggregated data for last 7 days
// @route   GET /api/analytics/weekly
// @access  Private
const getWeeklyAnalytics = async (req, res, next) => {
    try {
        const logs = await FoodLog.find({
            userId: req.user._id,
        }).sort({ createdAt: -1 }).limit(100); // Simple limit for recent logs

        // Grouping by date in JS for simplicity, though MongoDB aggregation is better for large data
        const grouped = logs.reduce((acc, log) => {
            if (!acc[log.date]) {
                acc[log.date] = { date: log.date, calories: 0, protein: 0, carbs: 0, fat: 0 };
            }
            acc[log.date].calories += log.calories;
            acc[log.date].protein += log.protein;
            acc[log.date].carbs += log.carbs;
            acc[log.date].fat += log.fat;
            return acc;
        }, {});

        const result = Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date));
        res.json(result.slice(-7)); // Return last 7 active days
    } catch (error) {
        next(error);
    }
};

module.exports = { getWeeklyAnalytics };
