import { NextResponse } from 'next/server';
import { dbConfigured } from '@/lib/db';
import { LEAD_INTERESTS } from '@/lib/features';
import { insertLead, isRecentDuplicate, validateLead } from '@/lib/leads';
import { clientIp, rateLimiter, sameOrigin } from '@/lib/requestGuard';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MESSAGES = {
  en: { invalid: 'Invalid request.', limit: 'Too many requests. Please try again in a few minutes.', down: 'We could not save your request right now. Please call or email us.',
    name: 'Please enter your name.', phone: 'Please enter a valid 10-digit phone number.', company: 'Please enter your company name.', email: 'Please enter a valid email.' },
  hi: { invalid: 'अमान्य अनुरोध।', limit: 'बहुत ज़्यादा अनुरोध। कुछ मिनट बाद फिर कोशिश करें।', down: 'अभी आपका अनुरोध सेव नहीं हो सका। कृपया कॉल या ईमेल करें।',
    name: 'कृपया अपना नाम लिखें।', phone: 'कृपया सही 10 अंकों का फ़ोन नंबर लिखें।', company: 'कृपया कंपनी का नाम लिखें।', email: 'कृपया सही ईमेल लिखें।' },
};

// 5 leads per 10 minutes per IP.
const limited = rateLimiter(5, 600_000);

export async function POST(request: Request) {
  // Only accept posts from this site's own pages.
  if (!sameOrigin(request)) return NextResponse.json({ ok: false, error: MESSAGES.en.invalid }, { status: 403 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: MESSAGES.en.invalid }, { status: 400 }); }
  const t = MESSAGES[body.language === 'hi' ? 'hi' : 'en'];

  if (typeof body.website === 'string' && body.website) return NextResponse.json({ ok: true }); // honeypot: bots fill it
  if (limited(clientIp(request))) return NextResponse.json({ ok: false, error: t.limit }, { status: 429 });

  const result = validateLead(body, LEAD_INTERESTS);
  if ('error' in result) return NextResponse.json({ ok: false, error: t[result.error as keyof typeof t] ?? t.invalid, field: result.error }, { status: 400 });
  if (!dbConfigured()) {
    console.error('Lead not saved: DB_* environment variables are missing');
    return NextResponse.json({ ok: false, error: t.down }, { status: 503 });
  }

  try {
    if (!(await isRecentDuplicate(result.lead.phone))) await insertLead(result.lead);
  } catch (error) {
    console.error('Lead not saved', error);
    return NextResponse.json({ ok: false, error: t.down }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
