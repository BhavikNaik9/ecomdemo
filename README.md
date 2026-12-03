# NORA — Vue Ecommerce Demo

Fully static Vue 3 ecommerce site (Home → Shop → Cart → Order success). No backend.

**Node required:** `20.18.1` (see `.nvmrc`)

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/products` | Product list (12 items) |
| `/cart` | Cart |
| `/success` | Order success |

Cart state is stored in `localStorage`. Checkout only clears the cart and shows the success page.

## Run locally

```bash
# 1. Use Node 20.18.1
nvm use
# or: nvm install 20.18.1 && nvm use 20.18.1
# Windows (nvm-windows): nvm use 20.18.1

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/ecomdemo/`).

### Production build (static)

```bash
npm run build
npm run preview
```

`npm run build` outputs a static site in `dist/` ready for any static host.

## GitHub Pages

This repo deploys automatically on every push to `main` via `.github/workflows/deploy.yml`.

Live URL (after Pages is enabled):

**https://BhavikNaik9.github.io/ecomdemo/**

Hash routing (`/#/...`) is used so GitHub Pages works without server rewrites.
