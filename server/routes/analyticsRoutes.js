const express = require('express');
const { getWeeklyAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/weekly', protect, getWeeklyAnalytics);

module.exports = router;
