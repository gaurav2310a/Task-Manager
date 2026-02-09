const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  validateRegister,
  validateLogin
} = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

// Public routes
router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);

// Protected routes
router.get('/profile', authenticate, getProfile);

module.exports = router;
