# LOWKEY (Next.js demo store)

## Run (Node 20+)
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Structure
    app/         one folder per route; product/[id] is the dynamic route
    components/  Navbar, Footer, ProductCard (+Grid), Catalog, CartItem, Summary, Form, Newsletter
    context/     StoreContext: cart, wishlist, toasts
    data/        products.js (all product content)
    public/      logo and product artwork
    styles/      globals.css

## Interview notes
- **Why Context?** Navbar, cards, cart and checkout share state without prop drilling.
- **What is stored?** Only ids and quantities (`lk-cart`, `lk-wishlist`). Prices come from products.js.
- **Hydration:** localStorage is read in useEffect; `ready` stops the empty initial state overwriting saved data.
- **Totals:** derived on each render. Subtotal uses MRP; discount = MRP − price; delivery ₹79 below ₹999.
- **useMemo:** Catalog recalculates only when search, category, sort or bestseller mode changes.
- **Server vs client:** pages are server components unless they need state or events ("use client").
- **Validation:** Form.js holds the rules, shared by checkout and contact.

## Demo limits
No backend or payments. Contact and newsletter send nothing. Product images are original
illustrations; ratings, testimonials, contact details and social links are samples to replace.
A real store would need prices and orders verified on a server, and checked product claims.
