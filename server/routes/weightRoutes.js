const express = require('express');
const { logWeight, getWeightHistory } = require('../controllers/weightController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);

router.post('/log', logWeight);
router.get('/history', getWeightHistory);

module.exports = router;
