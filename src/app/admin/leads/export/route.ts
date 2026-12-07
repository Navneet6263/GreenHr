import type { NextRequest } from 'next/server';
import { SESSION_COOKIE, readSessionValue } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { describeDbError, exportLeads, formatIst, parseFilter } from '@/lib/leadsAdmin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const COLUMNS = [
  'LeadId', 'ReceivedIST', 'Name', 'Company', 'Phone', 'Email', 'Employees', 'Interest', 'Message',
  'SourcePage', 'LandingPage', 'Referrer', 'UtmSource', 'UtmMedium', 'UtmCampaign', 'UtmTerm', 'UtmContent', 'Language',
] as const;

/** CSV cell: quoted, and a leading = + - @ is neutralised so Excel never runs it as a formula. */
function cell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  if (!readSessionValue(request.cookies.get(SESSION_COOKIE)?.value)) return new Response('Unauthorized', { status: 401 });
  if (!dbConfigured()) return new Response('Database is not configured.', { status: 503 });

  const filter = parseFilter(Object.fromEntries(request.nextUrl.searchParams));
  try {
    const rows = await exportLeads(filter);
    const lines = [COLUMNS.join(',')];
    for (const row of rows) {
      const record: Record<string, unknown> = { ...row, ReceivedIST: formatIst(row.CreatedAt) };
      lines.push(COLUMNS.map((column) => cell(record[column])).join(','));
    }
    const stamp = new Date().toISOString().slice(0, 10);
    // BOM so Excel opens Hindi names and ₹ correctly.
    return new Response(`﻿${lines.join('\r\n')}\r\n`, {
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
