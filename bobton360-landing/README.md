# Bobton360 landing page (static)

The customer-web landing page (`http://localhost:3000/`) as a standalone Next.js 16 project that builds to plain
static files. Same components, styles and texts as the app; no API, sign-in or server needed.

## Data

What the live page loads from the API at request time is baked in as JSON, captured on 2026-12-11:

| File | Source endpoint | Used by |
| --- | --- | --- |
| `data/packages.json` | `GET /api/v1/site/packages` | Pricing: Free Trial, Starter, Standard (most popular), Professional, Business; 4 currencies (INR, SAR, AED, USD) × Monthly / Quarterly / Annual |
| `data/faqs.json` | `GET /api/v1/site/faqs` | FAQ: the 18 published questions |

All other text comes from `messages/en.json` (the `meta`, `site` and `landing` namespaces of the app's messages).
To refresh prices or FAQs, replace the JSON files with new API responses and rebuild.

## Stack

| Package | Version |
| --- | --- |
| Next.js (App Router, Turbopack, `output: "export"`) | 16.5.1 |
| React / React DOM | 19.2.8 |
| next-intl | 4.14.9 |
| Tailwind CSS | 4.3.3 |
| TypeScript | 5.9.3 |

Requires Node.js 20.9 or later (`.nvmrc` pins 24). Versions are pinned exactly in `package.json`.

## Run

```bash
npm ci           # install the exact versions from package-lock.json
npm run dev      # http://localhost:3100
npm run build    # writes the static site to ./out
npm start        # serves ./out on http://localhost:3100
```

`npm ci` warns that it skipped install scripts for `@parcel/watcher` and `@swc/core` (pulled in by next-intl).
Both dev and build work without them.

## Changelog

- **2026-12-11**: upgraded Next.js 16.3.8 → 16.5.1 to fix a critical `npm audit` advisory (several Next.js CVEs,
  including RCE in the image optimizer and `use cache`). `npm audit` now reports 0 vulnerabilities; typecheck,
  `next build` and the dev server are verified on the new version.

Upload the contents of `out/` to any static host (Azure Static Web Apps, S3, Netlify, nginx...).

## Links

Sign up, Sign in, Book a demo and Support point to the real app when you build with its address:

```bash
NEXT_PUBLIC_APP_URL=https://your-bobton360-site npm run build
```

Without it they scroll to the page's "Book a demo" section.

## Differences from the app

- English only (the language switcher, which needs a server, is left out).
- Always shown as an anonymous visitor (no "your application" status for signed-in onboarding customers).
- Uses the live packages and FAQs as captured, not on every request.
