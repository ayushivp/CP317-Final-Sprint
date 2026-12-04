# The Espresso Edit

CP317A Group Project – Group 28
Ayushi Prajapati (Product Owner) · Leane David · Samuel Okwuegbuna

An online store for espresso machines and coffee equipment. Customers can browse, search, filter and sort
products, manage a cart, check out with 13% HST, and track their order. Store admins can manage products,
stock levels and orders.

## Requirements

- Any modern browser (Chrome, Firefox, Edge or Safari).
- **Python 3** (built into macOS; [python.org](https://www.python.org/downloads/) on Windows) to run a small local web server.
- **Node.js 18+** ([nodejs.org](https://nodejs.org)) only if you want to run the unit tests.
- An internet connection, so product photos load (they are linked from the web).

No build step, packages or database are needed. All data is kept in the browser's localStorage.

## Run the system

```bash
cd CP317-Final          # the folder that contains index.html
python3 -m http.server 8000
```

Open **http://localhost:8000** in your browser. Stop the server with `Ctrl + C`.

> Why a server? Safari blocks localStorage on pages opened straight from a file, so the cart would not work.
> In Chrome you can also just double-click `index.html`.

## Test accounts and demo data

| What | Value |
|---|---|
| Admin sign-in page | http://localhost:8000/login.html (or the **Admin** link in the footer) |
| Admin username | `admin` |
| Admin password | `espresso2026` |
| Demo order to track | Order `EE-DEMO01`, email `demo@espressoedit.ca` (status: Shipped) |
| Test card at checkout | `4242 4242 4242 4242`, expiry `08/28`, CVV `123` (demo only, nothing is charged) |
| Test postal code | `N2L 3C5` |

**Seed data:** after signing in, click **Reset demo data** on the Products page. This loads the starting
products and stock and the demo order from `seed-data.js`, and empties the cart.

## Main features

| Page | What it does |
|---|---|
| `index.html` | Catalogue: category filters, search, sort (price, name), add to cart, out-of-stock labels |
| `product.html` | Product detail page: description, features, materials, dimensions, what's included, warranty, image zoom |
| `features.html`, `journal.html` | Store features and journal (coffee articles) |
| `shipping.html`, `faqs.html` | Shipping & Returns and FAQs |
| `ProductInfo.html`, `products/` | Earlier product information and description pages (share the same cart and stock) |
| `cart/cart.html` | Cart: change quantities, remove items, subtotal + HST + total |
| `cart/checkout.html` | Checkout: contact, shipping and demo payment form with validation; order confirmation |
| `track.html` | Order tracking by order number + email |
| `login.html` | Admin sign-in |
| `admin.html` | Admin: add, edit, delete products and their details (description, features, etc.); reset demo data |
| `admin-inventory.html` | Admin: set stock per product |
| `admin-orders.html` | Admin: view orders, filter by status, update status |

## Project structure

```
index.html, script.js, style.css   Storefront
products-data.js                   Starting product catalogue (with product details)
catalog.js                         Search / filter / sort logic
product.html, product.js           Product detail page
features/journal/shipping/faqs     Store information pages
cart/                              Cart and checkout (cart.js, checkout.js + pages)
track.html                         Customer order tracking
orders.js                          Order history: lookup, status updates, summary
inventory.js                       Stock levels and stock checks
auth.js, login.html                Prototype admin sign-in
admin*.html, admin.js              Admin pages
seed-data.js                       Demo products, stock and sample order
products/, ProductInfo.html        Product information pages
*.test.js, cart/*.test.js          Unit tests
run-tests.js                       Runs all unit tests
```

## Run the tests

```bash
node run-tests.js
```

This runs all 50 unit tests (catalogue, cart, checkout, inventory, orders, admin sign-in).
Each file can also be run on its own, for example `node orders.test.js`.

## Data stored in the browser (localStorage)

| Key | Contents |
|---|---|
| `espresso-edit-products` | Product list, including `stock` |
| `espresso-edit-cart` | Items in the cart |
| `espresso-edit-orders` | All orders, newest first, with status history |
| `espresso-edit-last-order` | Most recent order (confirmation page) |
| `espresso-edit-admin-session` | Admin sign-in (sessionStorage, cleared when the tab closes) |

## Known limitations

- Prototype only: there is no server. Data lives in one browser, and the admin sign-in is checked in the
  browser, so it is not real security.
- Payment is a demo. No card is charged, and only the last 4 digits are kept.
- 13% Ontario HST is applied to every order, whatever province is chosen.
- Product photos are loaded from external websites and need an internet connection.
