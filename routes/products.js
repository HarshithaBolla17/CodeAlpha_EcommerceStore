// routes/products.js
// Handles: the homepage (product listing, with search & category filter)
// and the individual product detail page.

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET / -> homepage with all products, optional search and category filter
router.get('/', (req, res) => {
  let products = Product.getAllProducts();
  const { search, category } = req.query;

  if (search) {
    const term = search.toLowerCase();
    products = products.filter((p) => p.name.toLowerCase().includes(term));
  }

  if (category && category !== 'All') {
    products = products.filter((p) => p.category === category);
  }

  const categories = Product.getCategories();

  res.render('index', {
    products,
    categories,
    activeCategory: category || 'All',
    search: search || ''
  });
});

// GET /product/:id -> product detail page
router.get('/product/:id', (req, res) => {
  const product = Product.getProductById(req.params.id);
  if (!product) {
    return res.status(404).render('404');
  }
  res.render('product', { product });
});

module.exports = router;
