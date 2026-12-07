// npm run db:setup: runs the files in sql/ in order. Each file is safe to run again (it only creates what is missing),
// so this never drops or changes existing data. Needs a login that can CREATE TABLE (run once, e.g. as the DB owner).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { dbConfigured, getPool } from '../src/lib/db.ts';

async function main(): Promise<number> {
  if (!dbConfigured()) { console.error('Set DB_SERVER, DB_NAME, DB_USER and DB_PASSWORD in .env.local first.'); return 1; }
  const dir = join(import.meta.dirname, '..', 'sql');
  const files = (await readdir(dir)).filter((name) => name.endsWith('.sql')).sort();
  const pool = await getPool();
  try {
    for (const file of files) {
      const text = await readFile(join(dir, file), 'utf8');
      // SSMS-style "GO" separators split batches; batches that are only comments are skipped.
      const batches = text.split(/^\s*GO\s*$/im).map((batch) => batch.trim())
        .filter((batch) => batch.split('\n').some((line) => line.trim() && !line.trim().startsWith('--')));
      for (const batch of batches) await pool.request().batch(batch);
      console.log(`✔ ${file}`);
    }
    console.log('\nDone. Now run: npm run db:check');
    return 0;
  } finally {
    await pool.close();
  }
}

main().then((code) => process.exit(code), (error) => { console.error(`✖ ${(error as Error).message}`); process.exit(1); });
