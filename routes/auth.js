// routes/auth.js
// Handles: showing the register/login forms, processing registration,
// processing login, and logging out.

const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /register -> show the registration form
router.get('/register', (req, res) => {
  res.render('register', { error: null, formData: {} });
});

// POST /register -> create a new account
router.post('/register', (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  // Basic validation. In a real app you'd want even more checks,
  // but this covers the common mistakes a user might make.
  if (!name || !email || !password || !confirmPassword) {
    return res.render('register', { error: 'Please fill in all fields.', formData: req.body });
  }
  if (password.length < 6) {
    return res.render('register', { error: 'Password must be at least 6 characters.', formData: req.body });
  }
  if (password !== confirmPassword) {
    return res.render('register', { error: 'Passwords do not match.', formData: req.body });
  }
  if (User.findByEmail(email)) {
    return res.render('register', { error: 'An account with that email already exists.', formData: req.body });
  }

  const user = User.createUser({ name, email, password });

  // Log the user in immediately after registering.
  req.session.userId = user.id;
  req.session.user = { id: user.id, name: user.name, email: user.email };

  res.redirect('/');
});

// GET /login -> show the login form
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// POST /login -> check credentials and log the user in
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render('login', { error: 'Please enter both email and password.' });
  }

  const user = User.findByEmail(email);
  if (!user || !User.verifyPassword(password, user.password)) {
    // We give the same generic message for "no such user" and "wrong
    // password" — this is a security best practice. It avoids telling
    // an attacker whether a particular email is registered.
    return res.render('login', { error: 'Invalid email or password.' });
  }

  req.session.userId = user.id;
  req.session.user = { id: user.id, name: user.name, email: user.email };

  const redirectTo = req.session.redirectTo || '/';
  delete req.session.redirectTo;
  res.redirect(redirectTo);
});

// GET /logout -> destroy the session and send the user home
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
