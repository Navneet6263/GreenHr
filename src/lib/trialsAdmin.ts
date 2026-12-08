import { getPool, sql } from './db';
import { type LeadFilter, likePattern, rangeStart, startOfIstDay } from './leadsAdmin';
import { istToday } from './trialOptions';

// Read-only queries for the admin "Trial requests" tab.

export type TrialRow = {
  TrialId: number; Company: string; Industry: string; Employees: string; City: string; State: string; Website: string | null;
  Name: string; Designation: string | null; Email: string; Phone: string; Modules: string; PayrollToday: string | null;
  PreferredDate: Date; PreferredSlot: string; CallLanguage: string; Notes: string | null;
  SourcePage: string | null; LandingPage: string | null; Referrer: string | null;
  UtmSource: string | null; UtmMedium: string | null; UtmCampaign: string | null; UtmTerm: string | null; UtmContent: string | null;
  CreatedAt: Date;
};

function whereClause(request: sql.Request, filter: Pick<LeadFilter, 'range' | 'q'>): string {
  const parts: string[] = [];
  const since = rangeStart(filter.range);
  if (since) { request.input('since', sql.DateTime2(0), since); parts.push('CreatedAt >= @since'); }
  if (filter.q) {
    request.input('q', sql.NVarChar(110), likePattern(filter.q));
    const digits = filter.q.replace(/\D/g, '');
    if (digits.length >= 4) request.input('qd', sql.VarChar(30), likePattern(digits));
    parts.push(`(Company LIKE @q OR Name LIKE @q OR Email LIKE @q OR City LIKE @q OR Phone LIKE @q${digits.length >= 4 ? ' OR Phone LIKE @qd' : ''})`);
  }
  return parts.length ? `WHERE ${parts.join(' AND ')}` : '';
}

export async function listTrials(filter: Pick<LeadFilter, 'range' | 'q'>, page: number, size: number): Promise<{ rows: TrialRow[]; total: number }> {
  const pool = await getPool();
  const countRequest = pool.request();
  const countWhere = whereClause(countRequest, filter);
  const listRequest = pool.request().input('offset', sql.Int, (page - 1) * size).input('size', sql.Int, size);
  const listWhere = whereClause(listRequest, filter);
  const [count, list] = await Promise.all([
    countRequest.query<{ total: number }>(`SELECT COUNT(*) AS total FROM dbo.greenhr_web_trials ${countWhere}`),
    listRequest.query<TrialRow>(`SELECT * FROM dbo.greenhr_web_trials ${listWhere} ORDER BY CreatedAt DESC, TrialId DESC OFFSET @offset ROWS FETCH NEXT @size ROWS ONLY`),
  ]);
  return { rows: list.recordset, total: count.recordset[0]?.total ?? 0 };
}

export async function exportTrials(filter: Pick<LeadFilter, 'range' | 'q'>, limit = 20_000): Promise<TrialRow[]> {
  const pool = await getPool();
  const request = pool.request().input('limit', sql.Int, limit);
  const where = whereClause(request, filter);
  return (await request.query<TrialRow>(`SELECT TOP (@limit) * FROM dbo.greenhr_web_trials ${where} ORDER BY CreatedAt DESC, TrialId DESC`)).recordset;
}

/** Setup calls requested for today and the next 7 days (India dates), in call order. */
export async function upcomingCalls(now = Date.now()): Promise<TrialRow[]> {
  const pool = await getPool();
  const today = istToday(now);
  const result = await pool.request()
    .input('from', sql.Date, new Date(`${today}T00:00:00Z`))
    .input('to', sql.Date, new Date(new Date(`${today}T00:00:00Z`).getTime() + 7 * 86_400_000))
    .query<TrialRow>(`SELECT TOP 50 * FROM dbo.greenhr_web_trials WHERE PreferredDate BETWEEN @from AND @to ORDER BY PreferredDate, PreferredSlot, TrialId`);
  return result.recordset;
}

export async function trialStats(now = Date.now()): Promise<{ today: number; week: number; month: number; all: number }> {
  const pool = await getPool();
  const result = await pool.request()
    .input('today', sql.DateTime2(0), startOfIstDay(now))
    .input('week', sql.DateTime2(0), new Date(now - 7 * 86_400_000))
    .input('month', sql.DateTime2(0), new Date(now - 30 * 86_400_000))
    .query<{ today: number; week: number; month: number; all: number }>(`SELECT
      SUM(CASE WHEN CreatedAt >= @today THEN 1 ELSE 0 END) AS today,
      SUM(CASE WHEN CreatedAt >= @week THEN 1 ELSE 0 END) AS week,
      SUM(CASE WHEN CreatedAt >= @month THEN 1 ELSE 0 END) AS month,
      COUNT(*) AS [all] FROM dbo.greenhr_web_trials`);
  const row = result.recordset[0];
  return { today: row?.today ?? 0, week: row?.week ?? 0, month: row?.month ?? 0, all: row?.all ?? 0 };
}

/** DATE columns come back as midnight UTC; this turns them back into YYYY-MM-DD. */
export const dateOnly = (value: Date) => value.toISOString().slice(0, 10);
