/**
 * Environment and URL resolution for local, stage (Vercel Preview), and prod (Vercel Production).
 *
 * Resolution order:
 * 1. Explicit `APP_ENV` (`prod` / `production` / `stage` / `staging` / `local`)
 * 2. Vercel system env `VERCEL_ENV` (`production` / `preview` / `development`)
 * 3. Default to production when running in standard Node production or test without Vercel preview flags
 */

export type AppEnvironment = 'prod' | 'stage' | 'local';

export function resolveAppEnv(): AppEnvironment {
  const rawAppEnv = process.env.APP_ENV?.trim().toLowerCase();
  if (rawAppEnv === 'stage' || rawAppEnv === 'staging') {
    return 'stage';
  }
  if (rawAppEnv === 'prod' || rawAppEnv === 'production') {
    return 'prod';
  }
  if (rawAppEnv === 'local' || rawAppEnv === 'development' || rawAppEnv === 'dev') {
    return 'local';
  }

  const vercelEnv = process.env.VERCEL_ENV?.trim().toLowerCase();
  if (vercelEnv === 'preview') {
    return 'stage';
  }
  if (vercelEnv === 'development') {
    return 'local';
  }

  return 'prod';
}

export function isProductionEnv(): boolean {
  return resolveAppEnv() === 'prod';
}

export function resolveSiteUrl(): string {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    return configuredSiteUrl.replace(/\/+$/, '');
  }

  const env = resolveAppEnv();
  if (env === 'stage') {
    const rawAppEnv = process.env.APP_ENV?.trim().toLowerCase();
    // Explicit stage environment uses the dedicated stage domain; ephemeral PR previews fall back to VERCEL_URL.
    if (rawAppEnv === 'stage' || rawAppEnv === 'staging') {
      return 'https://stage.annura.life';
    }
    const vercelUrl = process.env.VERCEL_URL?.trim();
    if (vercelUrl) {
      return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
    }
    return 'https://stage.annura.life';
  }

  if (env === 'local') {
    return 'http://localhost:3000';
  }

  return 'https://annura.life';
}
