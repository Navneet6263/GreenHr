import { NextResponse, type NextRequest } from 'next/server';

// The domain's previous owner ran a PHP site that was hacked: spam sites still link to planted files such as
// /byidsbaa.php, /.well-known/otreqhxh.php and /index.html.bak.bak. This site has no PHP or backup files, so answer
// those URLs with "410 Gone" (removed for good), which makes Google drop them faster than a 404.
// Redirects in next.config.ts (e.g. /index.php/custom/*) run before this and still work.
export function proxy(request: NextRequest) {
  // Let's Encrypt certificate renewal must keep working.
  if (request.nextUrl.pathname.startsWith('/.well-known/acme-challenge/')) return NextResponse.next();
  return new NextResponse('410 Gone: this page was removed and will not come back.', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=86400' },
  });
}

export const config = {
  matcher: [
    // Server-script and backup file types this site never serves.
    '/(.*\\.(?:php|phtml|asp|aspx|jsp|cgi|bak|old|orig|sql|env|zip|tar|gz))',
    // Anything under /.well-known/ (security.txt etc. are not used here); acme-challenge is let through above.
    '/\\.well-known/(.*)',
  ],
};
