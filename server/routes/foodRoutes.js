const express = require('express');
const { searchFood, logFood, getLogs, deleteLog } = require('../controllers/foodController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect); // All food routes are protected

router.get('/search', searchFood);
router.post('/log', logFood);
router.get('/logs', getLogs);
router.delete('/logs/:id', deleteLog);

module.exports = router;
