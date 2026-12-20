# kadai-site-demo-shop

Demo shop site for **Kadai Site**: "Selvi Silks", a saree shop in Madurai. The owner changes this site by chatting; an AI agent edits only `content/` and `theme/`.

- `content/offers.json`, `products.json`, `hours.json`, `contact.json`: the fixed content schema.
- `theme/colors.css`: colours as CSS variables.
- Everything else (`app/`, `package.json`, `amplify.jsonc`) is code. The agent can't write there (the platform's allowlist blocks it).

Hosting: AWS Amplify Gen 3. `main` is production; every other branch gets a preview.
