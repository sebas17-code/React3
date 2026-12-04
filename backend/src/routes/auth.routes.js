
const { Router } = require('express');
const rateLimit = require('express-rate-limit');

const { login, logout } = require('../controllers/auth.controller');

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Demasiados intentos. Intenta nuevamente más tarde.'
  }
});

router.post('/login', loginLimiter, login);
router.post('/logout', logout);

module.exports = router;
