import type { NextConfig } from 'next';
import { pages } from './lib/pages';

// With a custom domain attached, the project's *.vercel.app address serves the same page; keep
// search engines on the custom domain. (Vercel already hides preview deployments from them.)
const canonicalHost = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://telexmail.app').hostname;
const hasCustomDomain = !canonicalHost.endsWith('.vercel.app');

// Content Security Policy: everything from this site only, plus Umami's script and beacons on
// stats.szram.uk. 'unsafe-inline' scripts are needed for
// the inline data Next.js streams into static pages and for the theme script (nonces would make
// every page dynamic). Preview deployments also allow Vercel's comment toolbar.
const preview = process.env.VERCEL_ENV === 'preview';
const live = preview ? ' https://vercel.live' : '';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://stats.szram.uk${live}`,
  "script-src-attr 'none'",
  `style-src 'self' 'unsafe-inline'${live}`,
  `img-src 'self' data: blob:${preview ? ' https://vercel.live https://vercel.com' : ''}`,
  `font-src 'self'${preview ? ' https://vercel.live https://assets.vercel.com' : ''}`,
  `connect-src 'self' https://stats.szram.uk${preview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}`,
  // Frames from this site only: the live demo on /demo, and the HTML mail frame inside it.
  `frame-src 'self'${live}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

// The live demo (public/demo-app, made by `npm run demo`) may be framed by this site's /demo page.
const demoCsp = csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'");

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // .app is HSTS-preloaded as a whole; this says the same for any other domain.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next 16 caching model: the release lookup in lib/release.ts is a `use cache` function.
  cacheComponents: true,
  // Public routes are prerendered; intent-based links fetch their full page in one request.
  partialPrefetching: false,
  // Keep unrelated subpage styles out of the landing page's render-blocking CSS.
  experimental: { cssChunking: 'graph' },
  images: {
    // Screenshots are mostly text, so they get a higher quality than the default 75.
    qualities: [75, 90],
    // Every width here is a candidate in each srcset, and every screenshot carries two srcsets
    // (light and dark). Images on this site show at 320 px or more, so the tiny defaults
    // (16–256) only made the HTML heavier: /features passed 300 KB, where audit crawlers stop.
    // Screenshots are 2560 px wide, so nothing larger is listed.
    imageSizes: [384],
    deviceSizes: [640, 828, 1080, 1280, 1920, 2560],
    // Optimized screenshots change only with a deploy, and each deploy has its own image URLs.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  // The repo root has its own package-lock.json (the Tauri CLI); this site is a separate project.
  turbopack: { root: __dirname },
  // Used for the footer year and security.txt's expiry.
  env: { BUILD_DATE: new Date().toISOString() },
  async rewrites() {
    // Older indexed/cached HTML still asks the optimizer for PNG screenshots. Serve the WebP
    // bytes at those old paths too; an HTTP redirect would fail an internal optimizer fetch.
    return [{ source: '/screens/:file([a-z0-9-]+)\\.png', destination: '/screens/:file.webp' }];
  },
  async headers() {
    const rules = [];
    for (const { path, lastModified } of Object.values(pages)) {
      rules.push({ source: path, headers: [{ key: 'Last-Modified', value: new Date(lastModified).toUTCString() }] });
    }
    // Not in development: the dev server needs eval for fast refresh.
    if (process.env.NODE_ENV === 'production') {
      rules.push({ source: '/:path*', headers: securityHeaders });
      // Later rules win for the same header.
      rules.push({
        source: '/demo-app/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: demoCsp },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      });
    }
    // The demo's own page is the app's index.html; /demo is the page to find.
    rules.push({ source: '/demo-app/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] });
    // Screenshots and icons in public/ aren't fingerprinted: cache a day, refresh in the background.
    rules.push({
      source: '/:file(screens/.*|icon-.*\\.png)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    });
    // These first-paint derivatives include their content hash in the filename.
    rules.push({ source: '/posters/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] });
    if (hasCustomDomain) {
      rules.push({
        source: '/:path*',
        has: [{ type: 'host' as const, value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      });
    }
    return rules;
  },
};

export default nextConfig;
