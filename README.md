# kadai-site-demo-shop

[![CI](https://github.com/Thirumalaiboobathi/kadai-site-demo-shop/actions/workflows/ci.yml/badge.svg)](https://github.com/Thirumalaiboobathi/kadai-site-demo-shop/actions/workflows/ci.yml)

The demo shop for **[Kadai Site](https://github.com/Thirumalaiboobathi/kadai-site-platform)**: *Selvi Silks*, a saree shop in Madurai. The owner changes this website by chatting in Tamil, Tanglish or English; an AI agent edits only `content/` and `theme/`.

**Live site:** https://kadai-site-demo-shop.amplify.app

## What the agent can change

Everything the owner can change is a small file. Everything else (`app/`, `package.json`, `amplify.jsonc`) is code, and the agent's allowlist blocks it.

| File | Shape |
|---|---|
| `content/offers.json` | `{ "offers": [{ "id", "title", "text", "discount_percent" (0-100 or null), "valid_until" ("YYYY-MM-DD" or null) }] }` |
| `content/products.json` | `{ "products": [{ "id", "name", "price_inr", "color", "category" }] }` |
| `content/hours.json` | `{ "opening": "HH:MM", "closing": "HH:MM" }` |
| `content/contact.json` | `{ "shop_name", "phone", "address" }` |
| `theme/colors.css` | CSS variables `--brand`, `--brand-text`, `--bg`, `--card`, `--text`, `--muted`, `--accent` as `#rrggbb` |

`tests/content.test.mjs` checks these shapes. It runs on every pull request, including the ones the agent opens, so a broken change shows a red check.

## What the page does with those files

- **Offers:** the biggest discount is the banner, the rest are cards. An offer whose `valid_until` has passed is hidden; one with 7 days or less left shows "N days left". Dates read "Valid till 17 Jan 2027 · 17 ஜனவரி 2027 வரை".
- **Hours:** "Open now / Closed now" is worked out in Indian time in the browser.
- **Contact:** the phone number becomes tap-to-call and a WhatsApp chat link (a 10-digit number gets `91` in front); the address becomes a Google Maps link.
- **Products:** each product gets a saree, cotton, pavadai or veshti picture drawn in code (`app/saree.tsx`) in its `color`, and its `category` gets a Tamil label (silk பட்டு, cotton பருத்தி, kids குழந்தைகள், men ஆண்கள்). No photos are used.
- **Colours:** everything is derived from the seven variables in `theme/colors.css`, so changing `--brand` re-colours the whole site.
- The `seed` tag marks the starting content. The platform's demo reset puts `content/` and `theme/` back to it.

## How it is hosted

AWS Amplify Gen 3 (Basic plan). `main` is production; every pull request gets its own preview URL. The platform merges an approved change into `main`, and an Undo rolls the production alias back and reverts the commit.

The git tag `seed` marks the starting content. The platform's nightly job restores `content/` and `theme/` to that tag, so the demo is clean for the next visitor.

## Develop

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm test
```
