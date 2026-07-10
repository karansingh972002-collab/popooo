# HopeBox Design Upgrade — Design Spec

**Date:** 2026-07-08
**Project:** e-commerce (React 18 + Vite 5 + React Router 6, plain CSS)
**Status:** Approved by user through brainstorming (visual companion session)

## Context

The current app is a demo-grade "ShopHub" storefront styled as a Myntra clone
(`--myntra-pink` CSS variables), with a mixed catalog (phones, dresses, yoga
mats, makeup), inconsistent currency (Rs. filters, $ prices), and an aggressive
50%-off popup on page load.

The client's real business: **HopeBox**, a US-market electronics and gadgets
store, priced in USD.

**Approved direction:** "Bold & Friendly" — warm orange, rounded corners,
deal-forward value-retailer voice.
**Approved approach:** Restyle in place. Keep React + plain CSS per-component
files. No new dependencies, no Tailwind, no component library.

## Scope

Full brand pass: all pages restyled, catalog and copy rewritten, branding
replaced. No backend, auth, payment, or state-management changes.

## 1. Design System

All tokens live in `src/index.css` `:root`, replacing the Myntra set.

### Colors

| Token | Value | Use |
|---|---|---|
| `--primary` | `#f97316` | Buttons, links, accents, logo chip |
| `--primary-deep` | `#c2410c` | Hover states, deal text |
| `--ink` | `#1c1917` | Headings, body text |
| `--muted` | `#78716c` | Secondary text, captions |
| `--cream` | `#fff7ed` | Hero and highlight surfaces |
| `--surface` | `#fafaf9` | Cards, page sections |
| `--border` | `#e7e5e4` | Borders, dividers |
| `--success` | `#16a34a` | In-stock, savings |
| `--success-bg` | `#dcfce7` | Stock badge background |
| `--deal-bg` | `#ffedd5` | Deal badge background |

Neutrals are warm (stone), not cold grays.

### Typography

Font: **Inter** (Google Fonts link in `index.html`), fallback to system stack.
Weight does the hierarchy work:

- Hero headline: 34px/800, letter-spacing -1px
- Section heading: 20px/700
- Body: 14px/400
- Caption/meta: 12px/400 muted
- Category labels on cards: 11px/600 uppercase, letter-spacing 0.5px

### Shape & elevation

- Radius: 14px cards, 10px buttons/inputs, 8px small buttons, 6px badges
- Shadows: soft two-layer (`0 1px 3px rgba(28,25,23,.08), 0 4px 14px rgba(28,25,23,.06)`); deepen slightly on card hover
- Buttons: primary = solid orange, white 700-weight text; secondary = white, 1.5px border, ink text

### Logo

Wordmark only: `hope` (800 weight, ink) + `box` (white on orange rounded chip).
Favicon: orange rounded square with white "h" (inline SVG data URI in
`index.html`). No icon asset needed.

## 2. Page Layouts

### Header (`Header.jsx` / `Header.css`)

- Slim ink-colored utility bar: "Free shipping over $50 · 30-day returns"
- Main row: logo · search bar (front and center, placeholder "Search phones,
  laptops, audio...") · account / wishlist / cart with orange count badge
- Category nav row: Deals · Phones · Laptops · Audio · Gaming · Accessories
- Sticky on scroll

### Home (`Home.jsx` / `Home.css`)

Top to bottom:
1. **Hero** — cream background, one featured deal: headline, price + savings,
   CTA button, product photo right
2. **Category tiles** — five tiles (Phones, Laptops, Audio, Gaming, Accessories),
   image + label, click filters the grid
3. **Deals of the week** — horizontal scroll row of discounted product cards
4. **Product grid** — full width; filter chips row above (see below)
5. **Trust strip** — fast shipping / 1-yr warranty / easy returns
6. **Footer** — simple: logo, category links, support links, copyright

### Filtering (approved: chips, not sidebar)

Single row above the grid: category pills (All + 5 categories) · price dropdown
("Under $100", "$100–500", "$500–1000", "$1000+") · sort dropdown (Recommended,
Price low→high, Price high→low, Rating). The left sidebar and the brand filter
are removed. Filter state stays client-side React state as today.

### Product card (`ProductCard.jsx` / `ProductCard.css`)

Image area with discount chip (top-left, orange) and wishlist heart (top-right,
white circle) · category label · name · rating ★ + review count · price (800
weight) + struck-through original · orange "Add" button.

### Product detail (`ProductDetail.jsx` / `ProductDetail.css`)

Two columns: large image left; name, rating, price + savings badge, one-line
spec highlight, stock badge, Add to cart right. Related products (same
category) below.

### Cart (`Cart.jsx` / `Cart.css`)

Line items with image, name, spec line, qty stepper, remove — left. Sticky
order summary card right: subtotal, shipping (free over $50, else $5.99),
total, checkout CTA. Empty state: friendly illustration text + "Browse deals"
button.

### Checkout (`Checkout.jsx` / `Checkout.css`)

Single page, two columns: address + payment form fields left (visual only, no
real payment integration — unchanged behavior), order summary right.

### Login / Signup (`Login.jsx`, `Signup.jsx` / `Login.css`)

Centered card on surface background: logo, minimal fields, primary button,
friendly copy. UI-only as today.

## 3. Data & Content

### Catalog (`src/data/products.js`)

Replace all 34 items with **~28 electronics products** across Phones, Laptops,
Audio, Gaming, Accessories. Product shape:

```js
{
  id, name, category,          // category ∈ 5 nav categories
  brand,                       // Apple, Samsung, Sony, Logitech, Anker, ...
  price, originalPrice,        // USD numbers
  rating, reviews,             // e.g. 4.8, 2341
  inStock,                     // boolean
  spec,                        // one-liner: "M2 · 8GB · 256GB"
  image                        // Unsplash URL, w=500&h=500&fit=crop
}
```

Existing fields consumed elsewhere in the code are preserved during the
rewrite; new fields (`spec`, `inStock`) are additive.

### Copy voice

Friendly value-retailer: "Good tech. Great prices." Concrete benefit lines, no
hype-caps, no urgency popups.

### Branding sweep

Every "ShopHub" occurrence → HopeBox wordmark treatment; `index.html` title
"HopeBox — Good tech. Great prices.", favicon per §1.

## 4. Removals

- `src/components/Popup.jsx` and `Popup.css` — deleted; its import/render in
  the app removed. No replacement modal. The utility bar carries any promo.
- Left filter sidebar and brand filter (Nike/Adidas/Puma/Reebok) — replaced by
  chip row.
- All "Rs." strings and the Myntra token set.

## 5. Error Handling

- Product images: `onError` handler swaps in a neutral placeholder (surface
  background, product name text) so dead Unsplash links never show broken
  images.
- Filtered-to-empty grid: "No products match — clear filters" state with a
  reset button.

## 6. Verification

After implementation, drive the real app headless (gstack browse):

1. Home: hero, tiles, deals row, grid render; no console errors
2. Filter chips: category + price + sort actually change the grid
3. Product detail: open from card, verify layout + related products
4. Cart: add, change qty, remove, totals correct (free shipping boundary at $50)
5. Checkout, Login, Signup: render and accept input
6. Responsive screenshots at 375px / 768px / 1280px for every page
7. Screenshot set delivered for client review

## Out of Scope

Backend, real auth, payment integration, cart persistence, admin panel,
multi-currency. These are the "real functionality" phase — separate spec when
the user is ready.
