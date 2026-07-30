const express = require('express');
const router  = express.Router();

const { signup, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { signupRules, loginRules, validate } = require('../middleware/validationMiddleware');

// Public — no token needed
router.post('/signup', signupRules, validate, signup);
router.post('/login',  loginRules, validate, login);

// Protected — token required
// protect runs first, then getMe runs if token is valid
router.get('/me', protect, getMe);

module.exports = router;