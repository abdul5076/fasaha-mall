# Fasaha Mall

A multi-vendor marketplace app with two parts in one project:

- **Buyer Storefront** (`/`) — browse products, add to cart, checkout with Cash/Bank Transfer on Delivery
- **Seller Dashboard** (`/seller`) — manage products and orders

A floating button in the corner switches between the two views.

---

## 1. Run it on your computer (test first)

You need [Node.js](https://nodejs.org) installed (version 18 or higher).

```bash
# 1. Unzip this project, then open a terminal inside the folder
cd fasaha-mall

# 2. Install dependencies (one-time)
npm install

# 3. Start the app locally
npm run dev
```

This opens the app at `http://localhost:5173`. Open it in your browser to test everything.

---

## 2. Build the production version

```bash
npm run build
```

This creates a `dist/` folder — this is your finished, optimized website. This is what you upload to make it live.

---

## 3. Put it online (free) — choose ONE

### Option A: Netlify (easiest, drag & drop)
1. Go to https://app.netlify.com
2. Sign up free (use email or GitHub)
3. Drag the `dist/` folder onto the Netlify dashboard
4. You get a live link instantly, e.g. `https://fasaha-mall.netlify.app`
5. (Optional) In Site Settings → Domain, connect your own domain name later

### Option B: Vercel
1. Go to https://vercel.com and sign up free
2. Click "Add New Project" → upload the project folder (or connect GitHub)
3. It builds and deploys automatically

### Option C: GitHub Pages
1. Push this project to a GitHub repository
2. In repo Settings → Pages, set source to the `dist` folder (after building)
3. Your app is live at `https://yourusername.github.io/fasaha-mall`

---

## 4. Make it "installable" (PWA)

This project is already configured as a **Progressive Web App (PWA)**. Once it's live online (Step 3):

- On Android (Chrome): visit the site → tap the menu (⋮) → **"Add to Home screen" / "Install app"**
- On iPhone (Safari): tap Share → **"Add to Home Screen"**

It will appear on the home screen with its own icon, open full-screen (no browser bar), and work offline for previously-loaded pages — just like a real app, with **no app store needed**.

---

## 5. Turn it into a downloadable APK (Android app file)

Once your PWA is live online (has a public URL), you can generate a real `.apk` file **without writing any native code**:

1. Go to https://www.pwabuilder.com
2. Paste your live site URL (e.g. `https://fasaha-mall.netlify.app`)
3. Click "Start" → it analyzes your PWA
4. Click "Package for Stores" → choose **Android**
5. Download the generated `.apk` / `.aab` file

You can now:
- Share the `.apk` file directly with people (they enable "Install from unknown sources" and tap it)
- Or upload the `.aab` to **Google Play Console** ($25 one-time developer fee) to publish on the Play Store properly

---

## 6. Connecting real data (next step)

Right now, products and orders are stored in memory (they reset on page refresh) — this is a working prototype/demo.

To make it a **real** app where buyer orders show up in the seller dashboard:

1. Create a free project at https://supabase.com (database + login + API, no backend coding needed)
2. Create tables: `products`, `orders`, `order_items`, `users`
3. Replace the `useState` mock data in `src/pages/BuyerApp.jsx` and `src/pages/SellerDashboard.jsx` with Supabase queries (`supabase.from('products').select()`, etc.)
4. Add login screens for buyers and sellers using Supabase Auth

This is the step that makes the app fully "real" — multiple sellers, multiple buyers, shared live data.

---

## Project Structure

```
fasaha-mall/
├── index.html
├── package.json
├── vite.config.js          ← PWA configuration
├── public/
│   ├── icon-192.png
│   └── icon-512.png
└── src/
    ├── main.jsx
    ├── App.jsx              ← routes + switcher button
    ├── index.css
    └── pages/
        ├── BuyerApp.jsx     ← storefront, cart, checkout
        └── SellerDashboard.jsx  ← product & order management
```

## Brand colors
- Navy: `#1a1a2e`
- Gold: `#f5a623`
- Background: `#f5f5f0`
