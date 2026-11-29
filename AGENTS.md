# LUMA Atelier invariants
- Stack: React, Vite, strict TypeScript, HashRouter, plain modular global CSS, Context/useReducer.
- Routes: `/`, `/shop`, `/product/:slug`, `/cart`; keep assets base-aware via `import.meta.env.BASE_URL`.
- `src/data/catalog.ts` is the single source for product names, prices, colors, and images.
- Cart rows store only `{ productId, colorId, quantity }`; variants merge by both IDs and persist under a versioned key.
- Verify with `npm run lint` and `npm run build`. Do not refactor unrelated working areas.
