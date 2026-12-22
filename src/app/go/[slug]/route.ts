import { after } from 'next/server';
import { dbConfigured } from '@/lib/db';
import { clientIp } from '@/lib/requestGuard';
import { cleanSlug, deviceOf, referrerHost, validSlug, visitorKey } from '@/lib/shortLinks';
import { findActiveLink, recordClick } from '@/lib/shortLinksDb';
import { SITE_URL } from '@/lib/site';

// www.greenhr.in/go/<slug>: sends the visitor on to the link's destination and counts the click after the response,
// so the redirect is not slowed down. Links are made in /admin/links. Never cached or indexed (robots.txt blocks /go/ too).

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NO_INDEX = { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' };

function notFound(): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Link not found | GreenHR</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1rem;color:#1f2937"><h1 style="font-size:1.4rem">This link is not active</h1>
<p>The short link you opened has ended or was typed wrong.</p><p><a href="${SITE_URL}/" style="color:#15803d">Go to the GreenHR home page</a></p></body></html>`;
  return new Response(html, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', ...NO_INDEX } });
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = cleanSlug((await params).slug);
  if (!validSlug(slug) || !dbConfigured()) return notFound();

  let link: Awaited<ReturnType<typeof findActiveLink>>;
  try {
    link = await findActiveLink(slug);
  } catch (error) {
    // Database down: still get the visitor somewhere useful.
    console.error('[go] lookup failed:', (error as Error).message);
    return new Response(null, { status: 302, headers: { Location: `${SITE_URL}/`, ...NO_INDEX } });
  }
  if (!link) return notFound();

  const userAgent = request.headers.get('user-agent') ?? '';
  const device = deviceOf(userAgent);
  // HEAD requests and bots (link previews in WhatsApp, LinkedIn etc.) are not people clicking.
  if (request.method === 'GET' && device !== 'bot') {
    const click = {
      linkId: link.LinkId,
      device,
      refHost: referrerHost(request.headers.get('referer')),
      visitorKey: visitorKey(clientIp(request), userAgent, process.env.ADMIN_SESSION_SECRET || 'greenhr-links'),
    };
    after(() => recordClick(click).catch((error) => console.error('[go] click not saved:', (error as Error).message)));
  }
  return new Response(null, { status: 302, headers: { Location: link.TargetUrl, ...NO_INDEX } });
}
