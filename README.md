# GitHub Pages Digital Store (No Cloudflare Required)

This static website is ready to publish directly on **GitHub Pages** with **zero Cloudflare** setup.

## Files Included
- `index.html` — Landing page, product card, and Buy Now button
- `styles.css` — Clean responsive dark-mode styling
- `script.js` — Holds your `CHECKOUT_URL` for instant digital delivery
- `README.md` — Quick deployment guide

## 1. Connect Instant Digital Delivery
GitHub Pages only serves static files, so do **not** put your paid digital product ZIP/PDF inside a public GitHub repository. Instead:
1. Upload your digital product file to a checkout platform that supports instant delivery (for example: **Gumroad**, **Payhip**, **Lemon Squeezy**, or **Razorpay** with redirect/email delivery).
2. Copy the product's checkout URL.
3. Open `script.js` and replace `CHECKOUT_URL` with that link.
4. Update the product title, price, and description in `index.html`.

## 2. Publish Directly on GitHub Pages
1. Create a new repository on GitHub (e.g., `my-digital-store`).
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait ~1 minute—GitHub will give you your live `https://<username>.github.io/<repo>/` URL.

## 3. Optional Custom Domain (No Cloudflare)
If you buy a custom domain, point its DNS records directly to GitHub Pages inside **Settings → Pages → Custom domain**.
