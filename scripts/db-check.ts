// npm run db:check: tests the SQL Server connection from .env.local and checks the website's tables (leads, trials, short links).
// Prints server and database names only, never the password.
import { dbConfigured, getPool } from '../src/lib/db.ts';

// Every column the website writes, per table.
const TABLES: Record<string, string[]> = {
  'dbo.greenhr_web_leads': ['LeadId', 'Name', 'Phone', 'Email', 'Company', 'Employees', 'Interest', 'Message', 'SourcePage', 'LandingPage', 'Referrer',
    'UtmSource', 'UtmMedium', 'UtmCampaign', 'UtmTerm', 'UtmContent', 'Language', 'CreatedAt'],
  'dbo.greenhr_web_trials': ['TrialId', 'Company', 'Industry', 'Employees', 'City', 'State', 'Website', 'Name', 'Designation', 'Email', 'Phone',
    'Modules', 'PayrollToday', 'PreferredDate', 'PreferredSlot', 'CallLanguage', 'Notes', 'SourcePage', 'LandingPage', 'Referrer',
    'UtmSource', 'UtmMedium', 'UtmCampaign', 'UtmTerm', 'UtmContent', 'CreatedAt'],
  'dbo.greenhr_web_links': ['LinkId', 'Slug', 'TargetUrl', 'PublicUrl', 'Note', 'IsActive', 'CreatedBy', 'CreatedAt', 'UpdatedAt'],
  'dbo.greenhr_web_link_clicks': ['ClickId', 'LinkId', 'ClickedAt', 'Device', 'RefHost', 'VisitorKey'],
};
// Short links can be paused or pointed somewhere else from the admin.
const NEEDS_UPDATE = new Set(['dbo.greenhr_web_links']);
// Tables without a CreatedAt column, and the date column to show instead.
const DATE_COLUMN: Record<string, string> = { 'dbo.greenhr_web_link_clicks': 'ClickedAt' };

const ok = (text: string) => console.log(`    ✔ ${text}`);
const bad = (text: string) => console.log(`    ✖ ${text}`);

async function main(): Promise<number> {
  console.log('\nGreenHR · database check\n');
  if (!dbConfigured()) {
    bad('DB_SERVER, DB_NAME, DB_USER and DB_PASSWORD must all be set in .env.local');
    return 1;
  }
  const where = `${process.env.DB_SERVER}${process.env.DB_INSTANCE ? `\\${process.env.DB_INSTANCE}` : `:${process.env.DB_PORT || 1433}`} / ${process.env.DB_NAME}`;
  console.log(`  Server: ${where} (user ${process.env.DB_USER})\n`);

  let pool;
  try {
    pool = await getPool();
    ok('Connected');
  } catch (error) {
    const e = error as { code?: string; message?: string };
    bad(`Could not connect (${e.code ?? 'error'}): ${e.message}`);
    if (e.code === 'ESOCKET' || e.code === 'ETIMEOUT') console.log('      Check the server name, port / instance, the DB server firewall (allow this server\'s IP on 1433), and that TCP/IP is on.');
    if (e.code === 'ELOGIN') console.log('      Check DB_USER / DB_PASSWORD, and that SQL Server allows "SQL Server and Windows Authentication" mode.');
    if (/self.signed|certificate/i.test(e.message ?? '')) console.log('      Server without a trusted certificate? Set DB_TRUST_SERVER_CERT=true');
    return 1;
  }

  try {
    const info = await pool.request().query<{ version: string; db: string }>(`SELECT CAST(SERVERPROPERTY('ProductVersion') AS varchar(30)) AS version, DB_NAME() AS db`);
    ok(`SQL Server ${info.recordset[0].version}, database "${info.recordset[0].db}"`);

    let allGood = true;
    for (const [table, expected] of Object.entries(TABLES)) {
      console.log(`\n  ${table}`);
      const columns = await pool.request().input('t', table)
        .query<{ name: string }>('SELECT c.name FROM sys.columns c WHERE c.object_id = OBJECT_ID(@t)');
      if (columns.recordset.length === 0) { bad('table not found. Run: npm run db:setup'); allGood = false; continue; }
      const have = new Set(columns.recordset.map((row) => row.name));
      const missing = expected.filter((name) => !have.has(name));
      if (missing.length) { bad(`missing columns: ${missing.join(', ')}`); allGood = false; continue; }
      ok('has every column the website writes');

      const perms = await pool.request().input('t', table).query<{ ins: number; sel: number; upd: number }>(
        `SELECT HAS_PERMS_BY_NAME(@t, 'OBJECT', 'INSERT') AS ins, HAS_PERMS_BY_NAME(@t, 'OBJECT', 'SELECT') AS sel, HAS_PERMS_BY_NAME(@t, 'OBJECT', 'UPDATE') AS upd`);
      const { ins, sel, upd } = perms.recordset[0];
      if (ins === 1) ok('login can INSERT'); else { bad(`login cannot INSERT: GRANT INSERT ON ${table} TO <login>`); allGood = false; }
      if (sel === 1) ok('login can SELECT'); else { bad(`login cannot SELECT: GRANT SELECT ON ${table} TO <login>`); allGood = false; }
      if (NEEDS_UPDATE.has(table)) {
        if (upd === 1) ok('login can UPDATE'); else { bad(`login cannot UPDATE: GRANT UPDATE ON ${table} TO <login>`); allGood = false; }
      }

      if (sel === 1) {
        // Table name comes from the fixed TABLES list above, never from input.
        const count = await pool.request().query<{ total: number; last: Date | null }>(`SELECT COUNT(*) AS total, MAX(${DATE_COLUMN[table] ?? 'CreatedAt'}) AS last FROM ${table}`);
        const { total, last } = count.recordset[0];
        ok(`${total} row(s)${last ? `, latest ${last.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST` : ''}`);
      }
    }

    if (!allGood) {
      const tables = await pool.request().query<{ name: string }>(`SELECT TOP 40 s.name + '.' + t.name AS name FROM sys.tables t JOIN sys.schemas s ON s.schema_id = t.schema_id ORDER BY t.name`);
      if (tables.recordset.length) console.log(`\n  Tables already in this database: ${tables.recordset.map((row) => row.name).join(', ')}`);
      console.log('\nFix the ✖ lines above, then run this again.\n');
      return 1;
    }
    console.log('\nAll good. Admin: /admin/auth (leads, trial requests, short links)\n');
    return 0;
  } finally {
    await pool.close();
  }
}

main().then((code) => process.exit(code), (error) => { console.error(error); process.exit(1); });
