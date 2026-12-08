// npm run leads: the latest website leads in the terminal (default 20; e.g. npm run leads -- 50).
import { dbConfigured, getPool, sql } from '../src/lib/db.ts';

async function main(): Promise<number> {
  if (!dbConfigured()) { console.error('Set DB_SERVER, DB_NAME, DB_USER and DB_PASSWORD in .env.local first.'); return 1; }
  const limit = Math.min(500, Math.max(1, Number(process.argv[2]) || 20));
  const pool = await getPool();
  try {
    const result = await pool.request().input('limit', sql.Int, limit).query<{
      LeadId: number; CreatedAt: Date; Name: string; Company: string; Phone: string; Employees: string | null; Interest: string | null; SourcePage: string | null; UtmSource: string | null;
    }>('SELECT TOP (@limit) LeadId, CreatedAt, Name, Company, Phone, Employees, Interest, SourcePage, UtmSource FROM dbo.greenhr_web_leads ORDER BY CreatedAt DESC, LeadId DESC');
    if (result.recordset.length === 0) { console.log('No leads yet.'); return 0; }
    console.table(result.recordset.map((row) => ({
      id: row.LeadId,
      received: row.CreatedAt.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }),
      name: row.Name, company: row.Company, phone: row.Phone, team: row.Employees ?? '', interest: row.Interest ?? '',
      source: row.UtmSource || row.SourcePage || '',
    })));
    return 0;
  } finally {
    await pool.close();
  }
}

main().then((code) => process.exit(code), (error) => { console.error(`✖ ${(error as Error).message}`); process.exit(1); });
