// models/Product.js
// Helper functions for reading product data from the database.

const { db } = require('../config/db');

function getAllProducts() {
  return db.get('products').value();
}

function getProductById(id) {
  return db.get('products').find({ id: Number(id) }).value();
}

function getCategories() {
  const products = getAllProducts();
  const categories = products.map((p) => p.category);
  // Remove duplicate categories using a Set, then convert back to an array.
  return [...new Set(categories)];
}

function reduceStock(id, quantity) {
  const product = getProductById(id);
  if (!product) return;
  const newStock = Math.max(0, product.stock - quantity);
  db.get('products').find({ id: Number(id) }).assign({ stock: newStock }).write();
}

module.exports = { getAllProducts, getProductById, getCategories, reduceStock };
