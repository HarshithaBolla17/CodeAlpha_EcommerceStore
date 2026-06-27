// config/db.js
// This file sets up our "database". We use lowdb, which is a simple
// database that stores everything in one JSON file (database.json).
// This is great for learning and for small projects because you can
// literally open database.json in a text editor and see your data.

const path = require('path');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');

// This is the file where ALL data (products, users, orders) will live.
const dbFile = path.join(__dirname, '..', 'database.json');
const adapter = new FileSync(dbFile);
const db = low(adapter);

// If the database file is empty (first time running the app),
// set up the starting structure: empty lists for users and orders,
// and an empty list for products (we will fill products via seed.js).
db.defaults({ products: [], users: [], orders: [], nextIds: { product: 1, user: 1, order: 1 } }).write();

// Small helper to get the next unique ID for a given collection
// (e.g. "product", "user", "order") and increase the counter.
function getNextId(type) {
  const current = db.get(`nextIds.${type}`).value();
  db.set(`nextIds.${type}`, current + 1).write();
  return current;
}

module.exports = { db, getNextId };
