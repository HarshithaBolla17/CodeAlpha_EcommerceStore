// server.js
// This is the MAIN file that starts our entire application.
// Run it with: npm start
//
// Here's the big picture of what happens when this file runs:
// 1. We set up Express (the web server framework).
// 2. We tell it how to handle sessions (so it remembers logged-in
//    users and their shopping carts between page loads).
// 3. We tell it where to find our HTML templates (views/ folder)
//    and our CSS/JS/image files (public/ folder).
// 4. We connect all our route files (auth, products, cart, orders).
// 5. We start listening for visitors on a port (like a phone number
//    for the website).

require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');

const { attachUser } = require('./middleware/auth');
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

// --- VIEW ENGINE SETUP ---
// EJS lets us write HTML files that can also contain dynamic data
// (like a product's name or price) using <%= %> tags.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- MIDDLEWARE SETUP ---
// Middleware are functions that run on EVERY request before it
// reaches our actual route logic.

// Lets us read form data submitted from HTML <form> tags.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serves static files (CSS, JS, images) from the "public" folder.
// So a file at public/css/style.css is available at /css/style.css.
app.use(express.static(path.join(__dirname, 'public')));

// Sets up sessions. The "secret" is used to securely sign the cookie
// that identifies each visitor. In a real production app, this
// should be a long random string kept in an environment variable
// (we load it from .env — see .env.example).
app.use(session({
  secret: process.env.SESSION_SECRET || 'change-this-secret-in-production',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // session lasts 1 day
}));

// Makes the logged-in user's info available in every template.
app.use(attachUser);

// --- ROUTES ---
// Each of these files handles a related group of URLs.
app.use('/', productRoutes);   // homepage, product detail page
app.use('/', authRoutes);      // register, login, logout
app.use('/', cartRoutes);      // cart view, add, update, remove
app.use('/', orderRoutes);     // checkout, order confirmation, order history

// --- 404 HANDLER ---
// If no route above matched, show a friendly "not found" page.
app.use((req, res) => {
  res.status(404).render('404');
});

// --- START THE SERVER ---
app.listen(PORT, () => {
  console.log(`\n  Store is running!`);
  console.log(`  Open this in your browser: http://localhost:${PORT}\n`);
});
