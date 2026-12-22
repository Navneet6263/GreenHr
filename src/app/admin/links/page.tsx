import type { Metadata } from 'next';
import Link from 'next/link';
import { BarChart3 } from 'lucide-react';
import { requireAdmin } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { describeDbError, formatIst } from '@/lib/leadsAdmin';
import { type LinkRow, listLinks } from '@/lib/shortLinksDb';
import { AdminHeader } from '../AdminHeader';
import { Empty, ErrorCard, SetupCard } from '../AdminParts';
import { CopyButton, CreateLinkForm, PublicLink } from './LinkForms';
import { SHORT_BASE, ToggleButton, plainUrl } from './parts';

export const metadata: Metadata = { title: 'Short links' };
export const dynamic = 'force-dynamic';

const n = (value: number | null) => (value ?? 0).toLocaleString('en-IN');

export default async function LinksPage() {
  const admin = await requireAdmin();
  let rows: LinkRow[] | null = null;
  let error: string | null = null;
  if (dbConfigured()) {
    try {
      rows = await listLinks();
    } catch (caught) {
      console.error('[admin/links] query failed:', (caught as Error).message);
      error = describeDbError(caught);
    }
  }

  return (
    <>
      <AdminHeader active="links" username={admin.username} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {!dbConfigured() ? <SetupCard /> : error ? <ErrorCard message={error} /> : rows && (
          <>
            <CreateLinkForm shortBase={SHORT_BASE} />
            {rows.length === 0
              ? <Empty filtered={false} what="short links" hint="Make one above. Every click on it is counted here." />
              : <LinkTable rows={rows} />}
            <p className="mt-4 text-xs leading-relaxed text-ink-soft">
              Clicks from link previews (WhatsApp, LinkedIn, Facebook) and bots are not counted. Unique = different device and network.
              Leads = demo and trial requests whose first page was this link&apos;s page, since the link was made (only for links to greenhr.in).
            </p>
          </>
        )}
      </main>
    </>
  );
}

function LinkTable({ rows }: { rows: LinkRow[] }) {
  return (
    <section aria-label="Short links" className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[1040px] text-left text-sm">
          <thead className="bg-canvas text-xs tracking-wider text-ink-soft uppercase">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Short link</th>
              <th scope="col" className="px-4 py-3 font-semibold">Sends to</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Clicks</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Unique</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Today</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">7 days</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Leads</th>
              <th scope="col" className="px-4 py-3 font-semibold">Last click</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => {
              const short = `${SHORT_BASE}${row.Slug}`;
              return (
                <tr key={row.LinkId} className={`align-top hover:bg-canvas/60 ${row.IsActive ? '' : 'opacity-60'}`}>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/links/${row.LinkId}`} className="font-semibold break-all text-ink hover:text-brand">/go/{row.Slug}</Link>
                      <CopyButton text={short} compact />
                    </div>
                    <div className="mt-1"><PublicLink linkId={row.LinkId} url={row.PublicUrl} /></div>
                    {!row.IsActive && <span className="mt-1 inline-block rounded bg-canvas px-1.5 py-0.5 text-xs text-ink-soft">Paused</span>}
                    {row.Note && <p className="mt-1 max-w-[220px] text-xs text-ink-soft">{row.Note}</p>}
                  </td>
                  <td className="max-w-[280px] px-4 py-4">
                    <a href={row.TargetUrl} target="_blank" rel="noopener noreferrer" className="line-clamp-2 text-xs break-all text-ink-soft hover:text-brand" title={row.TargetUrl}>{plainUrl(row.TargetUrl)}</a>
                    <p className="mt-1 text-xs text-ink-soft">Made {formatIst(row.CreatedAt)}{row.CreatedBy ? ` by ${row.CreatedBy}` : ''}</p>
                  </td>
                  <td className="px-4 py-4 text-right text-base font-bold text-ink tabular-nums">{n(row.Total)}</td>
                  <td className="px-4 py-4 text-right text-ink tabular-nums">{n(row.Unique)}</td>
                  <td className="px-4 py-4 text-right text-ink tabular-nums">{n(row.Today)}</td>
                  <td className="px-4 py-4 text-right text-ink tabular-nums">{n(row.Week)}</td>
                  <td className="px-4 py-4 text-right tabular-nums">{row.Leads === null ? <span className="text-ink-soft" title="Only for links to greenhr.in">–</span> : <span className={row.Leads ? 'font-semibold text-brand' : 'text-ink'}>{n(row.Leads)}</span>}</td>
                  <td className="px-4 py-4 text-xs whitespace-nowrap text-ink-soft">{row.LastClick ? formatIst(row.LastClick) : 'No clicks yet'}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1.5">
                      <Link href={`/admin/links/${row.LinkId}`} className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-ink hover:border-brand hover:text-brand"><BarChart3 className="h-3 w-3" aria-hidden />Report</Link>
                      <ToggleButton linkId={row.LinkId} active={row.IsActive} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
