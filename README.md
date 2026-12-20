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

## How it is hosted

AWS Amplify Gen 3 (Basic plan). `main` is production; every pull request gets its own preview URL. The platform merges an approved change into `main`, and an Undo rolls the production alias back and reverts the commit.

The git tag `seed` marks the starting content. The platform's nightly job restores `content/` and `theme/` to that tag, so the demo is clean for the next visitor.

## Develop

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm test
```
