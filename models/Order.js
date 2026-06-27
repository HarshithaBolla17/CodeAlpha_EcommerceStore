// models/Order.js
// Helper functions for creating and reading orders.

const { db, getNextId } = require('../config/db');

function createOrder({ userId, items, total, shippingInfo }) {
  const order = {
    id: getNextId('order'),
    userId,
    items, // array of { productId, name, price, quantity }
    total,
    shippingInfo, // { fullName, address, city, postalCode, country }
    status: 'Processing',
    createdAt: new Date().toISOString()
  };
  db.get('orders').push(order).write();
  return order;
}

function getOrdersByUser(userId) {
  return db.get('orders').filter({ userId: Number(userId) }).value()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getOrderById(id) {
  return db.get('orders').find({ id: Number(id) }).value();
}

module.exports = { createOrder, getOrdersByUser, getOrderById };
