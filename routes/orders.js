// routes/orders.js
// Handles: the checkout page (shipping form), placing an order, the
// order confirmation page, and viewing past orders ("order history").

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const { requireLogin } = require('../middleware/auth');

// GET /checkout -> show shipping form + order summary
// requireLogin means: if you're not logged in, you'll be sent to the
// login page first, then brought back here automatically.
router.get('/checkout', requireLogin, (req, res) => {
  const cart = req.session.cart || [];

  if (cart.length === 0) {
    return res.redirect('/cart');
  }

  const cartDetails = cart.map((item) => {
    const product = Product.getProductById(item.productId);
    return {
      productId: item.productId,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      subtotal: product.price * item.quantity
    };
  });

  const total = cartDetails.reduce((sum, item) => sum + item.subtotal, 0);

  res.render('checkout', { cartDetails, total, error: null });
});

// POST /checkout -> validate shipping info, "process payment" (simulated),
// create the order, reduce stock, empty the cart, and show confirmation.
router.post('/checkout', requireLogin, (req, res) => {
  const cart = req.session.cart || [];
  const { fullName, address, city, postalCode, country } = req.body;

  if (cart.length === 0) {
    return res.redirect('/cart');
  }

  if (!fullName || !address || !city || !postalCode || !country) {
    const cartDetails = cart.map((item) => {
      const product = Product.getProductById(item.productId);
      return {
        productId: item.productId,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    });
    const total = cartDetails.reduce((sum, item) => sum + item.subtotal, 0);
    return res.render('checkout', {
      cartDetails,
      total,
      error: 'Please fill in all shipping fields.'
    });
  }

  // Build the final list of items for this order, and reduce stock
  // for each product accordingly.
  const items = cart.map((item) => {
    const product = Product.getProductById(item.productId);
    Product.reduceStock(item.productId, item.quantity);
    return {
      productId: item.productId,
      name: product.name,
      price: product.price,
      quantity: item.quantity
    };
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // NOTE: This is a simulated checkout — there is no real payment
  // processor connected. In a real store, this is the step where
  // you'd integrate something like Stripe to actually charge a card.
  const order = Order.createOrder({
    userId: req.session.userId,
    items,
    total,
    shippingInfo: { fullName, address, city, postalCode, country }
  });

  // Empty the cart now that the order has been placed.
  req.session.cart = [];

  res.redirect(`/order-confirmation/${order.id}`);
});

// GET /order-confirmation/:id -> thank-you page after a successful order
router.get('/order-confirmation/:id', requireLogin, (req, res) => {
  const order = Order.getOrderById(req.params.id);

  // Make sure people can only view their OWN order confirmations.
  if (!order || order.userId !== req.session.userId) {
    return res.status(404).render('404');
  }

  res.render('order-confirmation', { order });
});

// GET /orders -> a logged-in user's order history
router.get('/orders', requireLogin, (req, res) => {
  const orders = Order.getOrdersByUser(req.session.userId);
  res.render('orders', { orders });
});

module.exports = router;
