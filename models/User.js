// models/User.js
// Helper functions for working with users: finding them, creating them,
// and checking passwords. Keeping this logic in one file keeps our
// route files (routes/auth.js) clean and easy to read.

const bcrypt = require('bcryptjs');
const { db, getNextId } = require('../config/db');

function findByEmail(email) {
  return db.get('users').find({ email: email.toLowerCase().trim() }).value();
}

function findById(id) {
  return db.get('users').find({ id: Number(id) }).value();
}

// Creates a new user. The password is hashed (scrambled) before saving,
// so we NEVER store plain-text passwords in the database. This is a
// critical security practice for any real application.
function createUser({ name, email, password }) {
  const hashedPassword = bcrypt.hashSync(password, 10);
  const user = {
    id: getNextId('user'),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };
  db.get('users').push(user).write();
  return user;
}

// Compares a plain-text password (typed at login) against the
// hashed password stored in the database.
function verifyPassword(plainPassword, hashedPassword) {
  return bcrypt.compareSync(plainPassword, hashedPassword);
}

module.exports = { findByEmail, findById, createUser, verifyPassword };
