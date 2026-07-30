const express = require('express');
const router  = express.Router();

const { getAISuggestions, getStyleRecommendations } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/suggest',       protect, getAISuggestions);
router.post('/style-profile', protect, getStyleRecommendations); // 👈 new

module.exports = router;