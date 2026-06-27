// middleware/auth.js
// This middleware "guards" certain pages so only logged-in users can
// see them (like the checkout page or order history).

function requireLogin(req, res, next) {
  if (!req.session.userId) {
    // Save where they were trying to go, so we can send them back
    // there after they log in.
    req.session.redirectTo = req.originalUrl;
    return res.redirect('/login');
  }
  next();
}

// This middleware makes the current user's info available in EVERY
// EJS template automatically, so we can show "Hi, John" in the navbar
// without repeating that code in every single route.
function attachUser(req, res, next) {
  res.locals.currentUser = req.session.user || null;
  res.locals.cartCount = req.session.cart
    ? req.session.cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;
  next();
}

module.exports = { requireLogin, attachUser };
