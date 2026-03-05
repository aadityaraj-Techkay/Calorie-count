const WeightLog = require('../models/WeightLog');

// @desc    Log weight
// @route   POST /api/weight/log
// @access  Private
const logWeight = async (req, res) => {
    const { weight, date } = req.body;

    try {
        let log = await WeightLog.findOne({ userId: req.user._id, date });

        if (log) {
            log.weight = weight;
            await log.save();
        } else {
            log = await WeightLog.create({
                userId: req.user._id,
                weight,
                date
            });
        }

        res.status(201).json(log);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get weight history
// @route   GET /api/weight/history
// @access  Private
const getWeightHistory = async (req, res) => {
    try {
        const logs = await WeightLog.find({ userId: req.user._id }).sort({ date: 1 });
        res.json(logs);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { logWeight, getWeightHistory };
