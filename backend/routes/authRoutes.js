const express = require('express');
const { registerUser, verifyEmail, loginUser, resendOtp } = require('../controller/authController');
const router = express.Router();

router.post('/register', registerUser);
router.post('/verify-email', verifyEmail);
router.post('/login', loginUser);
router.post('/resend-otp', resendOtp);

module.exports = router;
