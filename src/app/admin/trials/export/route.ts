import type { NextRequest } from 'next/server';
import { SESSION_COOKIE, readSessionValue } from '@/lib/adminAuth';
import { csvFile } from '@/lib/csv';
import { dbConfigured } from '@/lib/db';
import { describeDbError, formatIst, parseFilter } from '@/lib/leadsAdmin';
import { slotLabel } from '@/lib/trialOptions';
import { dateOnly, exportTrials } from '@/lib/trialsAdmin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const COLUMNS = [
  'TrialId', 'ReceivedIST', 'Company', 'Industry', 'Employees', 'City', 'State', 'Website', 'Name', 'Designation', 'Email', 'Phone',
  'Modules', 'PayrollToday', 'CallDate', 'CallSlotIST', 'CallLanguage', 'Notes',
  'SourcePage', 'LandingPage', 'Referrer', 'UtmSource', 'UtmMedium', 'UtmCampaign', 'UtmTerm', 'UtmContent',
] as const;

export async function GET(request: NextRequest) {
  if (!readSessionValue(request.cookies.get(SESSION_COOKIE)?.value)) return new Response('Unauthorized', { status: 401 });
  if (!dbConfigured()) return new Response('Database is not configured.', { status: 503 });

  const filter = parseFilter(Object.fromEntries(request.nextUrl.searchParams));
  try {
    const rows = await exportTrials(filter);
    const stamp = new Date().toISOString().slice(0, 10);
    const records = rows.map((row) => ({
      ...row, ReceivedIST: formatIst(row.CreatedAt), CallDate: dateOnly(row.PreferredDate), CallSlotIST: slotLabel(row.PreferredSlot),
      CallLanguage: row.CallLanguage === 'hi' ? 'Hindi' : 'English',
    }));
    return new Response(csvFile(COLUMNS, records), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="greenhr-trials-${filter.range}-${stamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[admin/trials/export] query failed:', (error as Error).message);
    return new Response(describeDbError(error), { status: 502 });
  }
}
