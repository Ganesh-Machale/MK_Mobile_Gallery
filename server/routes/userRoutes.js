const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} = require('../controllers/userAuthController');
const {
  validateLogin,
  validateRegisterUser,
} = require('../middleware/validationMiddleware');

const router = express.Router();

const userAuthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.',
  },
});

router.post('/register', userAuthLimiter, validateRegisterUser, registerUser);
router.post('/login', userAuthLimiter, validateLogin, loginUser);
router.post('/logout', logoutUser);
router.get('/me', getCurrentUser);

module.exports = router;
