import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The SQL Server driver must run as plain Node, not bundled.
  serverExternalPackages: ['mssql', 'tedious'],
  // WebP only: AVIF encoding on first request was slow enough to stall pages (photos are already WebP).
  images: { formats: ['image/webp'] },
  // Old greencall.in HRMS URLs should 301 here once this site is live (set that up on the old server).
  // Old or mistyped URLs people (or Google) may still have. Permanent redirect, so search engines drop the old URL.
  async redirects() {
    return [
      { source: '/pricing', destination: '/contact', permanent: true },
      { source: '/pricing/:path*', destination: '/contact', permanent: true },
      // Free trial = company registration for now (it emails the login ID and password). Temporary, so the
      // /start-free-trial page can come back when the registration API is ready. Keep in sync with TRIAL_URL in src/lib/site.ts.
      { source: '/start-free-trial', destination: 'https://greencall.in/company_registration.aspx', permanent: false },
    ];
  },
  async headers() {
    return [
      { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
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
