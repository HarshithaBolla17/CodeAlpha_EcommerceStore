# The Corner Store — Simple E-commerce Site

A complete, beginner-friendly e-commerce site built with **Express.js**
(Node.js) and plain **HTML/CSS/JavaScript** (via EJS templates).

## Features
- 20 sample products across 10 categories, each with a real photo
- Product listings with search and category filters
- Product detail pages
- Shopping cart (add, update quantity, remove)
- User registration & login (passwords are securely hashed)
- Checkout flow with shipping form and order processing
- Order history page

## Quick Start
See the step-by-step guide provided separately for full instructions.
The short version:

```
npm install
npm run seed
npm start
```

Then open http://localhost:3000 in your browser.

## How data is stored
This project uses **lowdb**, a simple database that stores everything
in a single file called `database.json` (created automatically the
first time you run the seed script). This file is in plain JSON, so
you can open it in any text editor and see exactly what's stored —
great for learning how a database works under the hood.

## Project structure
```
config/      -> database connection + sample product seed data
models/      -> functions for reading/writing Users, Products, Orders
middleware/  -> login-protection and "current user" helpers
routes/      -> all the URL endpoints, grouped by feature
views/       -> EJS templates (the actual pages, like HTML with superpowers)
public/      -> CSS, JS, and images served directly to the browser
server.js    -> the file that starts everything
```

## Notes
- This is a learning project. Checkout is simulated — no real payment
  processor (like Stripe) is connected, so no real money moves.
- Product photos are loaded from free image URLs by default. See
  public/images/README.txt if you want to use your own photo files
  instead.
