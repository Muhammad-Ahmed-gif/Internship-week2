const express = require('express');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes in this file are protected by auth middleware
router.use(authMiddleware);

// Example protected route
router.get('/dashboard', (req, res) => {
  res.json({
    message: 'Welcome to your dashboard!',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }
  });
});

// Another example protected route
router.get('/profile', (req, res) => {
  res.json({
    message: 'User profile data',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      createdAt: req.user.createdAt
    }
  });
});

module.exports = router;

