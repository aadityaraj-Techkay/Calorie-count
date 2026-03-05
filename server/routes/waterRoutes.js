const express = require('express');
const { logWater, getDailyWater } = require('../controllers/waterController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);

router.post('/log', logWater);
router.get('/daily', getDailyWater);

module.exports = router;
