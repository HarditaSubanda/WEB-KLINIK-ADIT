// routes/authRoute.js
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');

router.get('/login', AuthController.showLoginForm);
router.post('/login', AuthController.login);
router.post('/logout', AuthController.logout);

module.exports = router;
