#!/usr/bin/env node
/**
 * Splits oversized Amplify Gen 3 edge route regexes (> 2000 chars) in
 * .amplify/deployment-manifest.json into smaller <= 2000-char chunks so
 * Amplify's edge router accepts every rule.
 */
import fs from 'fs';
import path from 'path';

const MAX_LEN = 2000;
const manifestPath = path.join(process.cwd(), '.amplify', 'deployment-manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.log('[fix_amplify_manifest] No .amplify/deployment-manifest.json found; skipping.');
  process.exit(0);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
if (!Array.isArray(manifest.routes)) {
  process.exit(0);
}

const updatedRoutes = [];
let splitCount = 0;

for (const route of manifest.routes) {
  const src = route?.source;
  if (
    typeof src === 'string' &&
    src.length > MAX_LEN &&
    src.startsWith('^/(?:') &&
    src.endsWith(')/?$')
  ) {
    const inner = src.slice('^/(?:'.length, -')/?$'.length);
    const parts = inner.split('|');
    let chunk = [];
    let chunkLen = '^/(?:)/?$'.length;

    for (const part of parts) {
      const addedLen = (chunk.length > 0 ? 1 : 0) + part.length;
      if (chunk.length > 0 && chunkLen + addedLen > MAX_LEN) {
        updatedRoutes.push({
          ...route,
          source: `^/(?:${chunk.join('|')})/?$`,
        });
        chunk = [part];
        chunkLen = '^/(?:)/?$'.length + part.length;
      } else {
        chunk.push(part);
        chunkLen += addedLen;
      }
    }
    if (chunk.length > 0) {
      updatedRoutes.push({
        ...route,
        source: `^/(?:${chunk.join('|')})/?$`,
      });
    }
    splitCount++;
  } else {
    updatedRoutes.push(route);
  }
}

if (splitCount > 0) {
  manifest.routes = updatedRoutes;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`[fix_amplify_manifest] Split ${splitCount} oversized route(s); total routes: ${updatedRoutes.length}`);
} else {
  console.log('[fix_amplify_manifest] All routes within limit.');
}
