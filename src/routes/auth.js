// src/routes/auth.js
const express = require('express');
const UserController = require('../controllers/UserController');
const { validateRegistration, validateLogin } = require('../middleware/validation');
const { protect } = require('../middleware/auth');

const router = express.Router();
const userController = new UserController();

router.post('/register', validateRegistration, userController.register);
router.post('/login', validateLogin, userController.login);
router.get('/profile', protect, userController.getProfile);
router.put('/profile', protect, userController.updateProfile);

module.exports = router;