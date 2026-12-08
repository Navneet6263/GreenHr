import { NextResponse } from 'next/server';
import { dbConfigured } from '@/lib/db';
import { clientIp, rateLimiter, sameOrigin } from '@/lib/requestGuard';
import { insertTrial, recentTrialId } from '@/lib/trial';
import { TRIAL_LISTS } from '@/lib/trialLists';
import { FIELD_ERRORS, validateTrial } from '@/lib/trialOptions';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DOWN = 'We could not save your request right now. Please call or email us and we will set up your trial.';
const limited = rateLimiter(3, 600_000); // 3 trial requests per 10 minutes per IP

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 403 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 }); }

  if (typeof body.website2 === 'string' && body.website2) return NextResponse.json({ ok: true, id: 0 }); // honeypot: bots fill it
  if (limited(clientIp(request))) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });

  const result = validateTrial(body, TRIAL_LISTS);
  if ('error' in result) return NextResponse.json({ ok: false, error: FIELD_ERRORS[result.error] ?? 'Please check the form.', field: result.error }, { status: 400 });
  if (!dbConfigured()) {
    console.error('Trial request not saved: DB_* environment variables are missing');
    return NextResponse.json({ ok: false, error: DOWN }, { status: 503 });
  }

  try {
    const existing = await recentTrialId(result.trial.phone, result.trial.email);
    const id = existing ?? (await insertTrial(result.trial));
    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error('Trial request not saved:', (error as Error).message);
    return NextResponse.json({ ok: false, error: DOWN }, { status: 502 });
  }
}
