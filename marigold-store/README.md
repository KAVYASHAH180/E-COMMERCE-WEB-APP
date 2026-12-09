# Marigold: e-commerce product catalog (web development capstone)

A React + Vite online store. It is a demo: no real payments, orders or backend.

## Run it
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production files in dist/ (serve or deploy; does not open by double-click)
    npm run build:single  # dist-single/index.html, opens by double-click

Needs Node 20.19+ or 22.12+.

## Deploy
- **Netlify, no code:** open https://app.netlify.com/drop and drag in the `dist` folder.
- **Vercel / Netlify / Render from GitHub:** push this folder to a repository and import it.
  Build command `npm run build`, output folder `dist`. Config files are included
  (`vercel.json`, `netlify.toml`, `render.yaml`).

## How the task requirements are met
| Requirement | Where |
|---|---|
| Modular frontend | `src/components`, `src/pages`, `src/context` (state), `src/lib` (pricing, catalog) |
| Client-side routing | React Router in `src/App.jsx`; filters and search are kept in the URL |
| Optimized assets | Minified build, one chunk per page (except home), separate vendor chunk, lazy-loaded WebP photos, self-hosted fonts |
| Live deployment | Configs above; deploy to get the public URL |

## Features
Search, department/price/stock filters, sorting, product gallery, sizes, wishlist, cart with
coupon `WELCOME10`, checkout validation, order history. Cart and orders are saved in the browser.

## Credits
Product data and photos: DummyJSON (MIT, see `src/data/DUMMYJSON-LICENSE.txt`). Photos load from
cdn.dummyjson.com. Prices, ratings and stock are sample values.
