// npm run db:check: tests the SQL Server connection from .env.local and checks the dbo.Leads table.
// Prints server and database names only, never the password.
import { dbConfigured, getPool } from '../src/lib/db.ts';

const EXPECTED = ['LeadId', 'Name', 'Phone', 'Email', 'Company', 'Employees', 'Interest', 'Message', 'SourcePage', 'LandingPage', 'Referrer',
  'UtmSource', 'UtmMedium', 'UtmCampaign', 'UtmTerm', 'UtmContent', 'Language', 'CreatedAt'];

const ok = (text: string) => console.log(`  ✔ ${text}`);
const bad = (text: string) => console.log(`  ✖ ${text}`);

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
    if (e.code === 'ESOCKET') console.log('    Check the server name, port / instance, firewall, and that TCP/IP is on in SQL Server Configuration Manager.');
    if (e.code === 'ELOGIN') console.log('    Check DB_USER / DB_PASSWORD, and that SQL Server allows "SQL Server and Windows Authentication" mode.');
    if (/self.signed|certificate/i.test(e.message ?? '')) console.log('    Local server without a certificate? Set DB_TRUST_SERVER_CERT=true');
    return 1;
  }

  try {
    const info = await pool.request().query<{ version: string; db: string }>(`SELECT CAST(SERVERPROPERTY('ProductVersion') AS varchar(30)) AS version, DB_NAME() AS db`);
    ok(`SQL Server ${info.recordset[0].version}, database "${info.recordset[0].db}"`);

    const columns = await pool.request().query<{ name: string }>(`SELECT c.name FROM sys.columns c WHERE c.object_id = OBJECT_ID(N'dbo.Leads')`);
    if (columns.recordset.length === 0) {
      bad('Table dbo.Leads not found. Run: npm run db:setup');
      const tables = await pool.request().query<{ name: string }>(`SELECT TOP 30 s.name + '.' + t.name AS name FROM sys.tables t JOIN sys.schemas s ON s.schema_id = t.schema_id ORDER BY t.name`);
      if (tables.recordset.length) console.log(`    Tables already in this database: ${tables.recordset.map((row) => row.name).join(', ')}`);
      return 1;
    }
    const have = new Set(columns.recordset.map((row) => row.name));
    const missing = EXPECTED.filter((name) => !have.has(name));
    if (missing.length) { bad(`dbo.Leads is missing columns: ${missing.join(', ')}`); return 1; }
    ok('Table dbo.Leads has every column the website writes');

    const perms = await pool.request().query<{ ins: number; sel: number }>(
      `SELECT HAS_PERMS_BY_NAME('dbo.Leads', 'OBJECT', 'INSERT') AS ins, HAS_PERMS_BY_NAME('dbo.Leads', 'OBJECT', 'SELECT') AS sel`);
    const { ins, sel } = perms.recordset[0];
    if (ins === 1) ok('Login can INSERT (save leads)'); else bad('Login cannot INSERT into dbo.Leads: GRANT INSERT ON dbo.Leads TO <login>');
    if (sel === 1) ok('Login can SELECT (duplicate check + admin inbox)'); else bad('Login cannot SELECT from dbo.Leads: GRANT SELECT ON dbo.Leads TO <login>');

    const count = await pool.request().query<{ total: number; last: Date | null }>('SELECT COUNT(*) AS total, MAX(CreatedAt) AS last FROM dbo.Leads');
    const { total, last } = count.recordset[0];
    ok(`${total} lead(s) stored${last ? `, latest ${last.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST` : ''}`);
    console.log('\nAll good. Leads inbox: /admin/leads\n');
    return ins === 1 && sel === 1 ? 0 : 1;
  } finally {
    await pool.close();
  }
}

main().then((code) => process.exit(code), (error) => { console.error(error); process.exit(1); });
