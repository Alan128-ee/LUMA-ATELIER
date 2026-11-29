# LUMA Atelier

A responsive furniture storefront built as a frontend portfolio exercise. It includes home, catalog, product, cart, curated color collections, editorial journal, and journal article views; combined filters and sorting; favorites; product options; and a persistent cart.

## Stack

React, Vite, strict TypeScript, React Router (`HashRouter`), CSS, Context/useReducer, and Lucide icons. Node 22 LTS is recommended.

## Run locally

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Application code lives in `src/`, local production images in `public/images/`, and deployment configuration in `.github/workflows/deploy.yml`. Product, color, material, dimension, and care content comes from the single local catalog; dimensions and material descriptions are illustrative demo data rather than manufacturer specifications.

## GitHub Pages

Push the repository to `main`, then choose **Settings → Pages → Source: GitHub Actions**. The workflow builds and deploys `dist`; Vite uses a relative base and routing uses URL hashes for subdirectory-safe reloads.

## Known limitations

The catalog intentionally contains 9 products rather than the 46 shown in the visual reference. Routes also include `/collections`, `/collections/:slug`, `/journal`, and `/journal/:slug`. The refresh pack contains 34 WebP files: 16 product images and 18 material images. They are a mixture of AI reconstructions, source crops, and illustrative material samples—not original manufacturer photography. Nine material paths use seven separately prepared macro reconstructions; the other material files and several product images remain lower-resolution fallbacks. Olive Plant, Riven Walnut, Horizon, Toma, Ceramic Vase, and Decorative Book Set still use lower-resolution source frames. Some forms and shades can differ from the design reference, not every product has a large alternate view, and an exact Warm Grey Cove product photo is unavailable. The Account panel is a visual demonstration only: credentials are neither stored nor transmitted, and no account is created. This is a frontend demo without backend, authentication, OAuth, checkout, or payments.
