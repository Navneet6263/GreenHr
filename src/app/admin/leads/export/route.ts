import type { NextRequest } from 'next/server';
import { SESSION_COOKIE, readSessionValue } from '@/lib/adminAuth';
import { csvFile } from '@/lib/csv';
import { dbConfigured } from '@/lib/db';
import { describeDbError, exportLeads, formatIst, parseFilter } from '@/lib/leadsAdmin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const COLUMNS = [
  'LeadId', 'ReceivedIST', 'Name', 'Company', 'Phone', 'Email', 'Employees', 'Interest', 'Message',
  'SourcePage', 'LandingPage', 'Referrer', 'UtmSource', 'UtmMedium', 'UtmCampaign', 'UtmTerm', 'UtmContent', 'Language',
] as const;

export async function GET(request: NextRequest) {
  if (!readSessionValue(request.cookies.get(SESSION_COOKIE)?.value)) return new Response('Unauthorized', { status: 401 });
  if (!dbConfigured()) return new Response('Database is not configured.', { status: 503 });

  const filter = parseFilter(Object.fromEntries(request.nextUrl.searchParams));
  try {
    const rows = await exportLeads(filter);
    const stamp = new Date().toISOString().slice(0, 10);
    return new Response(csvFile(COLUMNS, rows.map((row) => ({ ...row, ReceivedIST: formatIst(row.CreatedAt) }))), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="greenhr-leads-${filter.range}-${stamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[admin/export] query failed:', (error as Error).message);
    return new Response(describeDbError(error), { status: 502 });
  }
}
