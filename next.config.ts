import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The SQL Server driver must run as plain Node, not bundled.
  serverExternalPackages: ['mssql', 'tedious'],
  // Images are resized ahead of time (npm run images) and picked by our own loader: Next's on-demand optimizer
  // stalled on some sizes (first request for a 640px city photo never finished).
  // 480 added so phones can pick the 480px city photo (most sit under a dark overlay).
  images: { loader: 'custom', loaderFile: './src/lib/imageLoader.ts', deviceSizes: [480, 640, 750, 828, 1080, 1200, 1920] },
  // Old greencall.in HRMS URLs should 301 here once this site is live (set that up on the old server).
  // Old or mistyped URLs people (or Google) may still have. Permanent redirect, so search engines drop the old URL.
  async redirects() {
    return [
      // One main address: www.greenhr.in. The bare domain sends visitors and Google there (certificate renewal left alone).
      { source: '/:path((?!\\.well-known/acme-challenge/).*)', has: [{ type: 'host', value: 'greenhr.in' }], destination: 'https://www.greenhr.in/:path', permanent: true },
      { source: '/pricing', destination: '/contact', permanent: true },
      // Admin sign-in moved to /admin/auth.
      { source: '/admin/login', destination: '/admin/auth', permanent: false },
      { source: '/pricing/:path*', destination: '/contact', permanent: true },
      // URLs of the previous owner's site on this domain (a PHP site, until about 2023), so any old links land on a real page.
      { source: '/index.php/custom/index', destination: '/', permanent: true },
      { source: '/index.php/custom/features', destination: '/features', permanent: true },
      { source: '/index.php/custom/contact', destination: '/contact', permanent: true },
      { source: '/index.php/custom/pricing', destination: '/contact', permanent: true },
      { source: '/index.php/:path*', destination: '/', permanent: true },
      { source: '/index.php', destination: '/', permanent: true },
      // Free trial = company registration for now (it emails the login ID and password). Temporary, so the
      // /start-free-trial page can come back when the registration API is ready. Keep in sync with TRIAL_URL in src/lib/site.ts.
      { source: '/start-free-trial', destination: 'https://greencall.in/company_registration.aspx', permanent: false },
    ];
  },
  async headers() {
    return [
      { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
      // Files for crawlers, not pages: keep them out of search results. Google still reads a noindex sitemap.
      { source: '/:file(sitemap\\.xml|robots\\.txt|llms\\.txt)', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      // Leads inbox: never indexed, cached or framed.
      { source: '/admin/:path*', headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Cache-Control', value: 'no-store' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ] },
    ];
  },
};

export default nextConfig;
