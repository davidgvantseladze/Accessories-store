# Sakart.co — Georgian-inspired accessories

A static storefront (HTML, CSS, JavaScript only, no build step).

## Pages
- `index.html` — home: hero, products, features, about, contact
- `product.html?id=keychain` / `product.html?id=air-freshener` — product page
- `cart.html` — checkout in three steps: Cart → Shipping → Payment

## Editing
- Products, prices and descriptions: the `PRODUCTS` list at the top of `js/main.js`
- Shipping price: `SHIPPING` in `js/main.js`
- Colors and fonts: the `:root` variables at the top of `css/style.css`
- Photos: replace the files in `images/` (keep the same names)

The cart is saved in the visitor's browser. Payment is not connected yet:
the last checkout step places a demo order only. Connect Stripe, PayPal or
Shopify Buy Button to take real payments.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
