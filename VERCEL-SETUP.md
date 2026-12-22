# Vercel Stage & Production Setup

This project (`eat_right_website`) lets **Vercel** build and deploy both environments natively via Git branches:

- **Stage (`main` branch)** -> `https://stage.annura.life` (Vercel Preview deployment)
- **Production (`prod` branch, promoted with `v*` tags)** -> `https://annura.life` (Vercel Production deployment)

## What Is Configured

- `vercel.json`: Explicit Next.js framework configuration (`npm ci`, `npm run build`).
- `next.config.ts`: Keeps `output: 'standalone'` for Docker while letting Vercel use its native Next.js output when `VERCEL` is set.
- `src/lib/env.ts`: Resolves `APP_ENV` / `VERCEL_ENV` and computes `siteConfig.url` (`https://annura.life` for prod, `https://stage.annura.life` for stage, or `VERCEL_URL` for ephemeral PR previews).
- **SEO & Indexing Protection on Stage**:
  - `src/app/robots.ts`: Disallows all crawlers on non-production (`stage` / Preview).
  - `src/app/layout.tsx`: Sets `robots: { index: false, follow: false }` on non-production.
  - `src/proxy.ts`: Adds `X-Robots-Tag: noindex, nofollow` on non-production responses (protects custom domain `stage.annura.life`).
  - `src/app/api/indexnow/route.ts`: Rejects `POST` submissions with `403` outside production.
- `scripts/validate_config.js`: Falls back to `process.env` on Vercel (`VERCEL=1`) and infers `stage` when `VERCEL_ENV=preview`.
- **Vercel Project (`eat-right-website-ors2`)**:
  - Production Branch set to `prod`.
  - `APP_ENV` and `NEXT_PUBLIC_SITE_URL` configured for both Preview (`stage` / `https://stage.annura.life`) and Production (`prod` / `https://annura.life`).
  - `stage.annura.life` domain added and DNS verified.

## Remaining Dashboard Step

- In Vercel **Project Settings -> Domains -> `stage.annura.life` -> Edit**, set **Git Branch** to `main`.

## Release Flow

- **Deploy to Stage**: Push or merge to `main` -> Vercel builds and deploys to `https://stage.annura.life`.
- **Tag & Promote to Production**:
  ```bash
  git tag v1.0.0
  git push origin v1.0.0 main:prod
  ```
  Pushing `main:prod` triggers Vercel's native Production build and deploys that exact tagged commit to `https://annura.life`.
