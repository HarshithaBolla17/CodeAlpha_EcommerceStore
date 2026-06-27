// config/seed.js
// Run this file once with "npm run seed" to fill your store with
// sample products. You can edit the list below to add your own
// products, change prices, names, descriptions, or images.

const { db, getNextId } = require('./db');

const sampleProducts = [
  // Clothing
  {
    name: 'Cotton Graphic T-Shirt',
    description: 'Soft, breathable 100% cotton t-shirt with a modern print. Machine washable and available for everyday casual wear.',
    price: 14.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    stock: 100
  },
  {
    name: 'Men\'s Denim Jacket',
    description: 'Classic mid-wash denim jacket with a comfortable regular fit. A timeless layer for cooler days, easy to pair with anything.',
    price: 54.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    stock: 30
  },

  // Footwear
  {
    name: 'Classic White Sneakers',
    description: 'Comfortable everyday sneakers made with breathable canvas and a cushioned sole. Perfect for walking, casual outings, or pairing with any outfit.',
    price: 49.99,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80',
    stock: 25
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with responsive cushioning and a breathable mesh upper. Built for daily training and long runs alike.',
    price: 64.99,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    stock: 22
  },

  // Electronics
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Over-ear headphones with noise isolation, 20-hour battery life, and a built-in microphone for calls. Connects easily to any Bluetooth device.',
    price: 39.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    stock: 40
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Tracks steps, heart rate, and sleep. Includes notifications, a bright touchscreen display, and a battery that lasts up to 7 days.',
    price: 79.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    stock: 18
  },

  // Accessories
  {
    name: 'Minimalist Backpack',
    description: 'A sleek, water-resistant backpack with a padded laptop sleeve, multiple compartments, and adjustable straps for all-day comfort.',
    price: 59.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    stock: 15
  },
  {
    name: 'Leather Wallet',
    description: 'Slim genuine leather wallet with 6 card slots, a cash pocket, and RFID-blocking protection to keep your information safe.',
    price: 24.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e90?w=600&q=80',
    stock: 50
  },

  // Home & Kitchen
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Keeps drinks cold for 24 hours or hot for 12. Leak-proof lid, fits in most cup holders, and made from durable, eco-friendly steel.',
    price: 19.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    stock: 60
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 2 elegant ceramic mugs, dishwasher and microwave safe. Each holds 12oz, perfect for coffee, tea, or hot chocolate.',
    price: 17.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80',
    stock: 35
  },

  // Beauty & Personal Care
  {
    name: 'Vitamin C Face Serum',
    description: 'Brightening facial serum with vitamin C and hyaluronic acid. Lightweight, fast-absorbing, and suitable for daily use.',
    price: 22.99,
    category: 'Beauty & Personal Care',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
    stock: 45
  },
  {
    name: 'Natural Bristle Hair Brush',
    description: 'Gentle detangling brush with natural bristles, designed to reduce frizz and distribute natural oils evenly through hair.',
    price: 12.99,
    category: 'Beauty & Personal Care',
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80',
    stock: 55
  },

  // Sports & Fitness
  {
    name: 'Yoga Mat',
    description: 'Non-slip, extra-thick yoga mat with a comfortable cushioned surface. Lightweight and easy to roll up and carry to class.',
    price: 27.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    stock: 38
  },
  {
    name: 'Adjustable Dumbbell Set',
    description: 'Space-saving adjustable dumbbells with a quick-change weight system. Great for home strength training at any fitness level.',
    price: 89.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&q=80',
    stock: 12
  },

  // Books
  {
    name: 'The Art of Focus (Paperback)',
    description: 'A practical guide to deep work and building better habits. A bestselling paperback packed with actionable strategies.',
    price: 13.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    stock: 70
  },
  {
    name: 'Illustrated Atlas of the World',
    description: 'A beautifully illustrated hardcover atlas featuring detailed maps, geography facts, and full-color photography.',
    price: 34.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80',
    stock: 20
  },

  // Gaming
  {
    name: 'Wireless Gaming Controller',
    description: 'Ergonomic wireless controller with responsive triggers and a long-lasting battery. Compatible with PC and most consoles.',
    price: 44.99,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600&q=80',
    stock: 28
  },
  {
    name: 'RGB Mechanical Keyboard',
    description: 'Tactile mechanical keyboard with customizable RGB backlighting, durable switches, and a compact layout for gaming desks.',
    price: 69.99,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
    stock: 24
  },

  // Bags & Luggage
  {
    name: 'Hardshell Cabin Suitcase',
    description: 'Lightweight hardshell carry-on with 360-degree spinner wheels and a built-in TSA lock. Fits most overhead bins.',
    price: 79.99,
    category: 'Bags & Luggage',
    image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600&q=80',
    stock: 16
  },
  {
    name: 'Travel Duffel Bag',
    description: 'Durable canvas duffel with a spacious main compartment and a separate shoe pocket. Great for weekend trips and the gym.',
    price: 36.99,
    category: 'Bags & Luggage',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80',
    stock: 32
  }
];

// Only seed if there are no products yet, so re-running this
// doesn't create duplicates.
const existing = db.get('products').value();
if (existing.length > 0) {
  console.log('Products already exist in the database. Skipping seed.');
  console.log(`Current product count: ${existing.length}`);
} else {
  sampleProducts.forEach((p) => {
    const product = { id: getNextId('product'), ...p };
    db.get('products').push(product).write();
  });
  console.log(`Seeded ${sampleProducts.length} sample products into database.json`);
}
