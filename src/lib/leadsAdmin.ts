import { getPool, sql } from './db';

// Read-only queries for the admin leads inbox. All values go in as parameters, never into the SQL text.

export type LeadRow = {
  LeadId: number; Name: string; Phone: string; Email: string | null; Company: string; Employees: string | null;
  Interest: string | null; Message: string | null; SourcePage: string | null; LandingPage: string | null; Referrer: string | null;
  UtmSource: string | null; UtmMedium: string | null; UtmCampaign: string | null; UtmTerm: string | null; UtmContent: string | null;
  Language: string | null; CreatedAt: Date;
};

export const RANGES = [
  { key: 'today', label: 'Today' },
  { key: '7d', label: '7 days' },
  { key: '30d', label: '30 days' },
  { key: '90d', label: '90 days' },
  { key: 'all', label: 'All time' },
] as const;
export type RangeKey = (typeof RANGES)[number]['key'];

export type LeadFilter = { range: RangeKey; q: string; interest: string };

const IST_OFFSET_MS = 330 * 60_000;

/** Start of today in India, as a UTC instant (CreatedAt is stored in UTC). */
export function startOfIstDay(now = Date.now()): Date {
  const ist = new Date(now + IST_OFFSET_MS);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - IST_OFFSET_MS);
}

export function rangeStart(range: RangeKey, now = Date.now()): Date | null {
  switch (range) {
    case 'today': return startOfIstDay(now);
    case '7d': return new Date(now - 7 * 86_400_000);
    case '30d': return new Date(now - 30 * 86_400_000);
    case '90d': return new Date(now - 90 * 86_400_000);
    default: return null;
  }
}

export function parseFilter(params: Record<string, string | string[] | undefined>): LeadFilter & { page: number } {
  const one = (key: string) => { const value = params[key]; return (Array.isArray(value) ? value[0] : value) ?? ''; };
  const range = RANGES.some((item) => item.key === one('range')) ? (one('range') as RangeKey) : '30d';
  const page = Math.max(1, Math.min(10_000, Number.parseInt(one('page'), 10) || 1));
  return { range, q: one('q').trim().slice(0, 100), interest: one('interest').trim().slice(0, 100), page };
}

/** LIKE pattern that treats %, _ and [ typed by the user as plain characters. */
export const likePattern = (value: string) => `%${value.replace(/[[%_]/g, (ch) => `[${ch}]`)}%`;

function whereClause(request: sql.Request, filter: LeadFilter): string {
  const parts: string[] = [];
  const since = rangeStart(filter.range);
  if (since) { request.input('since', sql.DateTime2(0), since); parts.push('CreatedAt >= @since'); }
  if (filter.q) {
    request.input('q', sql.NVarChar(110), likePattern(filter.q));
    // Phone search also matches when the user types digits without +91.
    const digits = filter.q.replace(/\D/g, '');
    if (digits.length >= 4) request.input('qd', sql.VarChar(30), likePattern(digits));
    parts.push(`(Name LIKE @q OR Company LIKE @q OR Email LIKE @q OR Phone LIKE @q${digits.length >= 4 ? ' OR Phone LIKE @qd' : ''})`);
  }
  if (filter.interest) { request.input('interest', sql.NVarChar(100), filter.interest); parts.push('Interest = @interest'); }
  return parts.length ? `WHERE ${parts.join(' AND ')}` : '';
}

export const PAGE_SIZE = 25;

export async function listLeads(filter: LeadFilter, page: number): Promise<{ rows: LeadRow[]; total: number }> {
  const pool = await getPool();
  const countRequest = pool.request();
  const countWhere = whereClause(countRequest, filter);
  const listRequest = pool.request();
  const listWhere = whereClause(listRequest, filter);
  listRequest.input('offset', sql.Int, (page - 1) * PAGE_SIZE).input('size', sql.Int, PAGE_SIZE);
  const [count, list] = await Promise.all([
    countRequest.query<{ total: number }>(`SELECT COUNT(*) AS total FROM dbo.greenhr_web_leads ${countWhere}`),
    listRequest.query<LeadRow>(`SELECT * FROM dbo.greenhr_web_leads ${listWhere} ORDER BY CreatedAt DESC, LeadId DESC OFFSET @offset ROWS FETCH NEXT @size ROWS ONLY`),
  ]);
  return { rows: list.recordset, total: count.recordset[0]?.total ?? 0 };
}

/** Every row that matches the filter, newest first, for CSV export (capped so a huge table can't stall the server). */
export async function exportLeads(filter: LeadFilter, limit = 20_000): Promise<LeadRow[]> {
  const pool = await getPool();
  const request = pool.request().input('limit', sql.Int, limit);
  const where = whereClause(request, filter);
  const result = await request.query<LeadRow>(`SELECT TOP (@limit) * FROM dbo.greenhr_web_leads ${where} ORDER BY CreatedAt DESC, LeadId DESC`);
  return result.recordset;
}

export type LeadStats = {
  today: number; week: number; month: number; all: number; last: Date | null;
  topSources: { label: string; leads: number }[];
  topInterests: { label: string; leads: number }[];
};

export async function leadStats(now = Date.now()): Promise<LeadStats> {
  const pool = await getPool();
  const month = new Date(now - 30 * 86_400_000);
  const totals = pool.request()
    .input('today', sql.DateTime2(0), startOfIstDay(now))
    .input('week', sql.DateTime2(0), new Date(now - 7 * 86_400_000))
    .input('month', sql.DateTime2(0), month)
    .query<{ today: number; week: number; month: number; all: number; last: Date | null }>(`SELECT
      SUM(CASE WHEN CreatedAt >= @today THEN 1 ELSE 0 END) AS today,
      SUM(CASE WHEN CreatedAt >= @week THEN 1 ELSE 0 END) AS week,
      SUM(CASE WHEN CreatedAt >= @month THEN 1 ELSE 0 END) AS month,
      COUNT(*) AS [all], MAX(CreatedAt) AS last FROM dbo.greenhr_web_leads`);
  // Where leads came from in the last 30 days: the UTM source if there is one, otherwise the page the form was sent from.
  const sources = pool.request().input('month', sql.DateTime2(0), month)
    .query<{ label: string; leads: number }>(`SELECT TOP 5 label, COUNT(*) AS leads FROM (
      SELECT COALESCE(NULLIF(UtmSource, ''), NULLIF(SourcePage, ''), '(unknown)') AS label FROM dbo.greenhr_web_leads WHERE CreatedAt >= @month
    ) AS s GROUP BY label ORDER BY leads DESC`);
  const interests = pool.request().input('month', sql.DateTime2(0), month)
    .query<{ label: string; leads: number }>(`SELECT TOP 5 COALESCE(Interest, '(not chosen)') AS label, COUNT(*) AS leads
      FROM dbo.greenhr_web_leads WHERE CreatedAt >= @month GROUP BY COALESCE(Interest, '(not chosen)') ORDER BY leads DESC`);
  const [t, s, i] = await Promise.all([totals, sources, interests]);
  const row = t.recordset[0];
  return {
    today: row?.today ?? 0, week: row?.week ?? 0, month: row?.month ?? 0, all: row?.all ?? 0, last: row?.last ?? null,
    topSources: s.recordset, topInterests: i.recordset,
  };
}

const IST = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
export const formatIst = (date: Date) => IST.format(date);

/** A connection or permission error, in words an admin can act on. Never includes the password. */
export function describeDbError(error: unknown): string {
  const e = error as { code?: string; number?: number; message?: string };
  if (e.code === 'ELOGIN') return 'SQL Server refused the login. Check DB_USER and DB_PASSWORD.';
  if (e.code === 'ESOCKET' || e.code === 'ETIMEOUT') return 'Could not reach SQL Server. Check DB_SERVER, DB_PORT / DB_INSTANCE, the firewall, and that TCP/IP is enabled.';
  if (e.number === 208) return 'A table this page needs (dbo.greenhr_web_leads or dbo.greenhr_web_trials) does not exist yet. Run: npm run db:setup';
  if (e.number === 229) return 'The DB login is missing SELECT permission on dbo.greenhr_web_leads or dbo.greenhr_web_trials.';
  if (e.number === 4060) return 'The database in DB_NAME was not found, or this login cannot open it.';
  return `Database error${e.code ? ` (${e.code})` : ''}${e.number ? ` #${e.number}` : ''}.`;
}
