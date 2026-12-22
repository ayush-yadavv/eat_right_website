import { afterEach, describe, expect, it, vi } from 'vitest';
import { isProductionEnv, resolveAppEnv, resolveSiteUrl } from './env';
import robots from '@/app/robots';
import { POST as indexNowPost } from '@/app/api/indexnow/route';

describe('env resolution for Vercel stage and prod', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('defaults to prod when no env overrides are set', () => {
    vi.stubEnv('APP_ENV', '');
    vi.stubEnv('VERCEL_ENV', '');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_URL', '');

    expect(resolveAppEnv()).toBe('prod');
    expect(isProductionEnv()).toBe(true);
    expect(resolveSiteUrl()).toBe('https://annura.life');
  });

  it('resolves explicit APP_ENV=stage to stage.annura.life', () => {
    vi.stubEnv('APP_ENV', 'stage');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');

    expect(resolveAppEnv()).toBe('stage');
    expect(isProductionEnv()).toBe(false);
    expect(resolveSiteUrl()).toBe('https://stage.annura.life');
  });

  it('infers stage from VERCEL_ENV=preview and uses VERCEL_URL for ephemeral previews', () => {
    vi.stubEnv('APP_ENV', '');
    vi.stubEnv('VERCEL_ENV', 'preview');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_URL', 'eat-right-website-git-feature.vercel.app');

    expect(resolveAppEnv()).toBe('stage');
    expect(isProductionEnv()).toBe(false);
    expect(resolveSiteUrl()).toBe('https://eat-right-website-git-feature.vercel.app');
  });

  it('prefers NEXT_PUBLIC_SITE_URL and strips trailing slashes', () => {
    vi.stubEnv('APP_ENV', 'stage');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://preview.annura.life/');

    expect(resolveSiteUrl()).toBe('https://preview.annura.life');
  });

  it('disallows crawlers in robots.ts when not in production', () => {
    vi.stubEnv('APP_ENV', 'stage');
    const result = robots();

    expect(result.rules).toEqual([{ userAgent: '*', disallow: '/' }]);
    expect(result.sitemap).toBeUndefined();
  });

  it('allows crawlers and exposes sitemap in robots.ts in production', () => {
    vi.stubEnv('APP_ENV', 'prod');
    const result = robots();

    expect(Array.isArray(result.rules)).toBe(true);
    expect(result.sitemap).toBe('https://annura.life/sitemap.xml');
  });

  it('blocks IndexNow POST submissions outside production', async () => {
    vi.stubEnv('APP_ENV', 'stage');
    const req = new Request('https://stage.annura.life/api/indexnow', {
      method: 'POST',
      body: JSON.stringify({}),
    });

    const res = await indexNowPost(req);
    expect(res.status).toBe(403);
  });
});
