# Vercel Stage & Production Setup

This project (`eat_right_website`) uses `main` for **Stage** and git tags (`v*`) for **Production**:

- **Stage (`main` branch)** -> `https://stage.annura.life` (auto-deployed as a Vercel Preview on every push to `main`)
- **Production (`v*` git tags)** -> `https://annura.life` (deployed to Vercel Production via GitHub Actions when you push a version tag like `v1.0.0`)

## What Is Configured in the Repository

- `vercel.json`: Explicit Next.js framework configuration (`npm ci`, `npm run build`).
- `next.config.ts`: Keeps `output: 'standalone'` for Docker while letting Vercel use its native Next.js output when `VERCEL` is set.
- `src/lib/env.ts`: Resolves `APP_ENV` / `VERCEL_ENV` and computes `siteConfig.url` (`https://annura.life` for prod, `https://stage.annura.life` for stage, or `VERCEL_URL` for ephemeral PR previews).
- **SEO & Indexing Protection on Stage**:
  - `src/app/robots.ts`: Disallows all crawlers on non-production (`stage` / Preview).
  - `src/app/layout.tsx`: Sets `robots: { index: false, follow: false }` on non-production.
  - `src/proxy.ts`: Adds `X-Robots-Tag: noindex, nofollow` on non-production responses (protects custom domain `stage.annura.life`).
  - `src/app/api/indexnow/route.ts`: Rejects `POST` submissions with `403` outside production.
- `scripts/validate_config.js`: Falls back to `process.env` on Vercel (`VERCEL=1`) and infers `stage` when `VERCEL_ENV=preview`.
- `.github/workflows/ci.yml`: Runs `lint`, `test`, and both `prod` and `stage` builds on pushes and PRs to `main`.
- `.github/workflows/deploy-prod.yml`: Triggers on `v*` tags (`v1.0.0`, etc.), runs `lint` and `test`, and deploys to Vercel Production (`--prod`).

## One-Time Setup (Vercel Dashboard + GitHub Secrets)

1. **Import Project in Vercel**
   - Connect `ayush-yadavv/eat_right_website` in Vercel.
   - Root Directory: `./` (or `eat_right_website` if imported from a monorepo).
   - **Important — Production Branch**: In **Project Settings -> Git -> Production Branch**, change it from `main` to `prod`.
     - This makes Vercel treat every push to `main` as a **Preview** deployment instead of Production.

2. **Configure Domains** (Project Settings -> Domains)
   - `annura.life` -> Production
   - `www.annura.life` -> Redirect to `annura.life` (308)
   - `stage.annura.life` -> Assign to Git Branch: `main` (Preview)

3. **Configure Environment Variables** (Project Settings -> Environment Variables)

   | Variable | Production (`v*` tags) | Preview (`main` / PRs) | Notes |
   | --- | --- | --- | --- |
   | `APP_ENV` | `prod` | `stage` | Controls indexing, IndexNow guard, and fallback URLs |
   | `NEXT_PUBLIC_SITE_URL` | `https://annura.life` | `https://stage.annura.life` | Scope `stage.annura.life` to `main` if you want PR previews to use `VERCEL_URL` |
   | `RESEND_API_KEY` | `re_...` (prod key) | `re_...` (stage/test key) | Required for `/api/waitlist` |
   | `RESEND_FROM_EMAIL` | `Annura AI <hello@annura.life>` | `Annura AI Stage <hello@stage.annura.life>` | Must use a verified Resend domain |
   | `WAITLIST_RECIPIENT_EMAIL` | `support@annura.life` | Your test inbox | Receives waitlist notifications |
   | `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-...` (prod) | Leave empty or stage GA4 ID | Optional; gated by consent banner |
   | `NEXT_PUBLIC_APP_STORE_PROVIDER_TOKEN` | Your App Store `pt` | Optional | Optional iOS campaign attribution |
   | `INDEXNOW_SECRET` | Random secret | Not needed | Protects `POST /api/indexnow` in prod |

4. **Add GitHub Secrets for Tag-Based Production Deploys**
   - Run `npx vercel link` locally in `eat_right_website/` and read `.vercel/project.json` to get `orgId` and `projectId`.
   - Create a Vercel API token at `https://vercel.com/account/tokens`.
   - In GitHub **Repo Settings -> Secrets and variables -> Actions**, add:
     - `VERCEL_TOKEN`
     - `VERCEL_ORG_ID`
     - `VERCEL_PROJECT_ID`

## Day-to-Day Release Flow

- **Deploy to Stage**: Push or merge to `main` -> Vercel automatically deploys to `https://stage.annura.life`.
- **Promote to Production**:
  ```bash
  git tag v1.0.0
  git push origin v1.0.0
  ```
  GitHub Actions runs `deploy-prod.yml` and promotes that exact commit to `https://annura.life`.
