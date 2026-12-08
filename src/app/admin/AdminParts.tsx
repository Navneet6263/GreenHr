import { Database, Inbox } from 'lucide-react';

// Empty, setup and error states shared by the admin tabs.
export function Empty({ filtered, what = 'leads', hint = 'Demo requests from the website will show up here.' }: { filtered: boolean; what?: string; hint?: string }) {
  return (
    <div className="mt-4 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
      <Inbox className="mx-auto h-10 w-10 text-ink-soft/50" aria-hidden />
      <p className="mt-3 font-semibold text-ink">{filtered ? `No ${what} match these filters` : `No ${what} yet`}</p>
      <p className="mt-1 text-sm text-ink-soft">{filtered ? 'Try a longer date range or clear the search.' : hint}</p>
    </div>
  );
}

export function SetupCard() {
  const steps = [
    'Fill DB_SERVER, DB_NAME, DB_USER and DB_PASSWORD in .env.local (or the server’s environment).',
    'Run npm run db:check to test the connection.',
    'Run npm run db:setup to create the dbo.greenhr_web_leads and dbo.greenhr_web_trials tables (skipped if they already exist).',
    'Restart the site. New demo leads and trial requests will appear here.',
  ];
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-8">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><Database className="h-5 w-5" aria-hidden /></span>
      <h1 className="mt-4 text-xl font-bold text-ink">Database not connected yet</h1>
      <p className="mt-1 text-sm text-ink-soft">The website is not saving leads or trial requests until SQL Server is set up. The form shows visitors a “call us” message meanwhile.</p>
      <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-ink">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
    </div>
  );
}

export function ErrorCard({ message }: { message: string }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-accent/30 bg-white p-8">
      <h1 className="text-xl font-bold text-ink">Could not load data</h1>
      <p className="mt-2 text-sm text-ink">{message}</p>
      <p className="mt-4 text-sm text-ink-soft">Run <code>npm run db:check</code> on the server for details.</p>
    </div>
  );
}
