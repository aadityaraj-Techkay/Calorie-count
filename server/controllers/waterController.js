const WaterLog = require('../models/WaterLog');

// @desc    Add water log
// @route   POST /api/water/log
// @access  Private
const logWater = async (req, res) => {
    const { amount, date } = req.body;

    try {
        let log = await WaterLog.findOne({ userId: req.user._id, date });

        if (log) {
            log.amount += amount;
            await log.save();
        } else {
            log = await WaterLog.create({
                userId: req.user._id,
                amount,
                date
            });
        }

        res.status(201).json(log);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get daily water log
// @route   GET /api/water/daily
// @access  Private
const getDailyWater = async (req, res) => {
    const { date } = req.query;

    try {
        const log = await WaterLog.findOne({ userId: req.user._id, date });
        res.json(log || { amount: 0 });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { logWater, getDailyWater };
