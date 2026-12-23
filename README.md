# Flat Rate Junk Removal — Local Source Code

This is the source for published version 154, commit 61eadd7be48eb3da59534565402bd77d9700e0aa. It contains 439 primary page routes, their shared React components, the original page datasets, styles and local images. This reflects the current published website; the remaining original-site migration is documented in `docs/remaining-migration-status.md`.

## Requirements

Install Node.js 24 with npm. Node.js 24 was used to build and validate this version. An internet connection is needed for the initial dependency installation and externally hosted resources such as Google Fonts.

## Run locally

1. Extract the ZIP.
2. Open a terminal (Windows PowerShell, macOS Terminal or Linux shell) inside the `flat-rate-junk-removal` folder, where `package.json` is located.
3. Run:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal, normally `http://localhost:5173/`. Press Ctrl+C to stop the server. You can browse page paths directly, for example `/pricing/`, `/privacy-policy/` or `/blog/`.

## Build and preview the production website

```sh
npm run build
npm run preview
```

Open the preview URL printed in the terminal, normally `http://localhost:4173/`. The build generates a `dist/` folder containing the static HTML pages and bundled assets. No PHP, WordPress, database or ChatGPT account is required to run the exported website.

For static hosting, publish the contents of `dist/` as the web root. Keep the generated directory paths and `index.html` files intact. The project currently expects root hosting rather than a nested subdirectory. Do not open HTML files by double-clicking them; use the development or preview server.

## Validation

```sh
npm run build
npm run check
npm test
node scripts/check-remaining-pages.mjs
```

The source was built and validated before export. Build output, dependencies, Git history and platform deployment files are intentionally excluded from this source ZIP; `npm ci` and `npm run build` recreate dependencies and output locally.

## Project structure

- `src/pages/`: route entry points.
- `src/page-meta.json`: page paths, titles, descriptions, canonical tags, stylesheets and body classes.
- `src/`: shared components, interactions, animation and original-content datasets.
- `public/`: local images, fonts if present, and stylesheets.
- `scripts/build.mjs`: Vite client/server bundles and static prerendering.
- `scripts/check.mjs`: generated-page checks.
- `docs/`: migration status and source limitations.

## Existing behavior

The quote form prepares an email draft for the visitor to review and send. It does not automatically submit to a backend or send an email. Original telephone, email, social, review and remaining external links are preserved. Canonical tags retain the original production domain; review them in `src/page-meta.json` before publishing to another production domain.

No environment variables or API keys are required for the current static functionality. Do not run `npm audit fix --force` as part of initial setup; the included lockfile preserves the validated dependencies.
