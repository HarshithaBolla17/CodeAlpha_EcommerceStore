// routes/cart.js
// Handles: viewing the cart, adding items, updating quantities, and
// removing items.
//
// HOW THE CART WORKS: we store the cart inside the user's "session".
// A session is a small bit of data the server remembers about a
// specific visitor between page loads (using a cookie to recognize
// them). This means the cart works even before someone logs in.

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Make sure req.session.cart always exists as an array before any
// cart route runs.
router.use((req, res, next) => {
  if (!req.session.cart) {
    req.session.cart = [];
  }
  next();
});

// GET /cart -> show everything currently in the cart
router.get('/cart', (req, res) => {
  const cart = req.session.cart;

  // Attach live product info (in case price/name changed) and
  // calculate a subtotal for each line plus the overall total.
  const cartDetails = cart.map((item) => {
    const product = Product.getProductById(item.productId);
    return {
      productId: item.productId,
      name: product ? product.name : 'Unknown product',
      image: product ? product.image : '',
      price: product ? product.price : 0,
      quantity: item.quantity,
      subtotal: product ? product.price * item.quantity : 0
    };
  });

  const total = cartDetails.reduce((sum, item) => sum + item.subtotal, 0);

  res.render('cart', { cartDetails, total });
});

// POST /cart/add -> add a product to the cart (or increase quantity
// if it's already there)
router.post('/cart/add', (req, res) => {
  const productId = Number(req.body.productId);
  const quantity = Math.max(1, Number(req.body.quantity) || 1);

  const product = Product.getProductById(productId);
  if (!product) {
    return res.status(404).send('Product not found');
  }

  const existingItem = req.session.cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    req.session.cart.push({ productId, quantity });
  }

  // After adding, send the shopper back to wherever they came from
  // (the homepage or the product page), or to the cart itself.
  const redirectTo = req.body.redirectTo || '/cart';
  res.redirect(redirectTo);
});

// POST /cart/update -> change the quantity of an item already in the cart
router.post('/cart/update', (req, res) => {
  const productId = Number(req.body.productId);
  const quantity = Number(req.body.quantity);

  if (quantity <= 0) {
    req.session.cart = req.session.cart.filter((item) => item.productId !== productId);
  } else {
    const item = req.session.cart.find((item) => item.productId === productId);
    if (item) item.quantity = quantity;
  }

  res.redirect('/cart');
});

// POST /cart/remove -> remove an item entirely
router.post('/cart/remove', (req, res) => {
  const productId = Number(req.body.productId);
  req.session.cart = req.session.cart.filter((item) => item.productId !== productId);
  res.redirect('/cart');
});

module.exports = router;
