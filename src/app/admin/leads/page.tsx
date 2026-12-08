import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CalendarDays, ChevronLeft, ChevronRight, Database, Download, Inbox, Mail, MessageCircle, Phone, Search, TrendingUp,
} from 'lucide-react';
import { requireAdmin } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { LEAD_INTERESTS } from '@/lib/features';
import {
  type LeadFilter, type LeadRow, type LeadStats, PAGE_SIZE, RANGES, describeDbError, formatIst, leadStats, listLeads, parseFilter,
} from '@/lib/leadsAdmin';
import { AdminHeader } from '../AdminHeader';
import { Empty, ErrorCard, SetupCard } from '../AdminParts';

export const metadata: Metadata = { title: 'Leads' };
export const dynamic = 'force-dynamic';

type Params = Record<string, string | string[] | undefined>;

/** Builds an /admin/leads URL that keeps the current filters and changes only what is passed. */
function leadsUrl(filter: LeadFilter & { page: number }, change: Partial<LeadFilter & { page: number }>, base = '/admin/leads'): string {
  const next = { ...filter, ...change };
  const query = new URLSearchParams();
  if (next.range !== '30d') query.set('range', next.range);
  if (next.q) query.set('q', next.q);
  if (next.interest) query.set('interest', next.interest);
  if (next.page > 1) query.set('page', String(next.page));
  const text = query.toString();
  return text ? `${base}?${text}` : base;
}

export default async function LeadsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const admin = await requireAdmin();
  const filter = parseFilter(await searchParams);

  let data: { rows: LeadRow[]; total: number; stats: LeadStats } | null = null;
  let error: string | null = null;
  if (dbConfigured()) {
    try {
      const [list, stats] = await Promise.all([listLeads(filter, filter.page), leadStats()]);
      data = { ...list, stats };
    } catch (caught) {
      console.error('[admin/leads] query failed:', (caught as Error).message);
      error = describeDbError(caught);
    }
  }

  return (
    <>
      <AdminHeader active="leads" username={admin.username} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {!dbConfigured() ? <SetupCard /> : error ? <ErrorCard message={error} /> : data && (
          <>
            <Stats stats={data.stats} />
            <Toolbar filter={filter} total={data.total} />
            {data.rows.length === 0 ? <Empty filtered={Boolean(filter.q || filter.interest || filter.range !== 'all')} /> : (
              <>
                <LeadTable rows={data.rows} />
                <Pager filter={filter} total={data.total} />
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}

function Stats({ stats }: { stats: LeadStats }) {
  const tiles = [
    { label: 'Today', value: stats.today, icon: <CalendarDays className="h-5 w-5" aria-hidden /> },
    { label: 'Last 7 days', value: stats.week, icon: <TrendingUp className="h-5 w-5" aria-hidden /> },
    { label: 'Last 30 days', value: stats.month, icon: <Inbox className="h-5 w-5" aria-hidden /> },
    { label: 'All time', value: stats.all, icon: <Database className="h-5 w-5" aria-hidden /> },
  ];
  return (
    <section aria-label="Summary" className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
      <div className="grid grid-cols-2 gap-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-2xl border border-line bg-white p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">{tile.icon}</span>
            <p className="mt-3 text-3xl font-bold text-ink tabular-nums">{tile.value.toLocaleString('en-IN')}</p>
            <p className="text-sm text-ink-soft">{tile.label}</p>
          </div>
        ))}
        <p className="col-span-2 text-xs text-ink-soft">Last lead: {stats.last ? formatIst(stats.last) : 'none yet'} · times in IST</p>
      </div>
      <TopList title="Top sources · 30 days" items={stats.topSources} />
      <TopList title="Asked about · 30 days" items={stats.topInterests} />
    </section>
  );
}

function TopList({ title, items }: { title: string; items: { label: string; leads: number }[] }) {
  const max = Math.max(1, ...items.map((item) => item.leads));
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-xs font-semibold tracking-wider text-ink-soft uppercase">{title}</p>
      {items.length === 0 ? <p className="mt-4 text-sm text-ink-soft">No leads in the last 30 days.</p> : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.label}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate text-ink" title={item.label}>{item.label}</span>
                <span className="font-semibold text-ink tabular-nums">{item.leads}</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-canvas"><div className="h-1.5 rounded-full bg-brand" style={{ width: `${(item.leads / max) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Toolbar({ filter, total }: { filter: LeadFilter & { page: number }; total: number }) {
  return (
    <section aria-label="Filters" className="mt-8 rounded-2xl border border-line bg-white p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Date range" className="flex flex-wrap gap-1.5">
          {RANGES.map((range) => {
            const active = range.key === filter.range;
            return (
              <Link key={range.key} href={leadsUrl(filter, { range: range.key, page: 1 })} aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${active ? 'bg-brand text-white' : 'text-ink-soft hover:bg-canvas hover:text-ink'}`}>
                {range.label}
              </Link>
            );
          })}
        </nav>
        <form method="get" className="flex flex-col gap-2 sm:flex-row">
          {filter.range !== '30d' && <input type="hidden" name="range" value={filter.range} />}
          <label className="relative">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
            <input name="q" defaultValue={filter.q} placeholder="Name, phone, company, email"
              className="w-full rounded-lg border border-line py-2 pr-3 pl-9 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:w-64" />
          </label>
          <label>
            <span className="sr-only">Interest</span>
            <select name="interest" defaultValue={filter.interest} className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand sm:w-48">
              <option value="">All interests</option>
              {LEAD_INTERESTS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <button type="submit" className="btn-primary">Apply</button>
        </form>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        <p className="text-ink-soft"><span className="font-semibold text-ink">{total.toLocaleString('en-IN')}</span> {total === 1 ? 'lead' : 'leads'}
          {(filter.q || filter.interest) && <> · <Link href={leadsUrl(filter, { q: '', interest: '', page: 1 })} className="font-medium text-brand">Clear search</Link></>}
        </p>
        {/* Plain <a>: a file download, not a page navigation. */}
        <a href={leadsUrl(filter, { page: 1 }, '/admin/leads/export')} className="btn-outline py-1.5"><Download className="mr-1.5 h-4 w-4" aria-hidden />Export CSV</a>
      </div>
    </section>
  );
}

const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

function Source({ row }: { row: LeadRow }) {
  const utm = [row.UtmSource, row.UtmMedium, row.UtmCampaign].filter(Boolean).join(' / ');
  return (
    <div className="space-y-1 text-xs">
      {row.SourcePage && <p className="text-ink" title="Page the form was sent from">{row.SourcePage}</p>}
      {row.LandingPage && row.LandingPage !== row.SourcePage && <p className="text-ink-soft" title="First page of the visit">Landed: {row.LandingPage}</p>}
      {utm && <p><span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">{utm}</span></p>}
      {!utm && row.Referrer && <p className="truncate text-ink-soft" title={row.Referrer}>From: {row.Referrer}</p>}
    </div>
  );
}

function LeadTable({ rows }: { rows: LeadRow[] }) {
  return (
    <section aria-label="Leads" className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead className="bg-canvas text-xs tracking-wider text-ink-soft uppercase">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Received</th>
              <th scope="col" className="px-4 py-3 font-semibold">Lead</th>
              <th scope="col" className="px-4 py-3 font-semibold">Contact</th>
              <th scope="col" className="px-4 py-3 font-semibold">Team</th>
              <th scope="col" className="px-4 py-3 font-semibold">Interest</th>
              <th scope="col" className="px-4 py-3 font-semibold">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.LeadId} className="align-top hover:bg-canvas/60">
                <td className="px-4 py-4 whitespace-nowrap text-ink-soft">
                  {formatIst(row.CreatedAt)}
                  <span className="mt-1 block text-xs">#{row.LeadId}{row.Language === 'hi' ? ' · हिंदी' : ''}</span>
                </td>
                <td className="px-4 py-4">
                  <p className="font-semibold text-ink">{row.Name}</p>
                  <p className="text-ink-soft">{row.Company}</p>
                  {row.Message && (
                    <details className="mt-2 max-w-xs">
                      <summary className="cursor-pointer text-xs font-medium text-brand">Message</summary>
                      <p className="mt-1 text-xs leading-relaxed whitespace-pre-line text-ink-soft">{row.Message}</p>
                    </details>
                  )}
                </td>
                <td className="px-4 py-4">
                  <p className="font-medium whitespace-nowrap text-ink tabular-nums">{row.Phone}</p>
                  <div className="mt-1.5 flex gap-1.5">
                    <a href={`tel:${row.Phone}`} className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-ink hover:border-brand hover:text-brand"><Phone className="h-3 w-3" aria-hidden />Call</a>
                    <a href={waLink(row.Phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-ink hover:border-brand hover:text-brand"><MessageCircle className="h-3 w-3" aria-hidden />WhatsApp</a>
                  </div>
                  {row.Email && <a href={`mailto:${row.Email}`} className="mt-1.5 flex items-center gap-1 text-xs break-all text-ink-soft hover:text-brand"><Mail className="h-3 w-3 shrink-0" aria-hidden />{row.Email}</a>}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-ink">{row.Employees ?? <span className="text-ink-soft">—</span>}</td>
                <td className="px-4 py-4 text-ink">{row.Interest ?? <span className="text-ink-soft">—</span>}</td>
                <td className="max-w-[240px] px-4 py-4"><Source row={row} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Pager({ filter, total }: { filter: LeadFilter & { page: number }; total: number }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (pages <= 1) return null;
  const from = (filter.page - 1) * PAGE_SIZE + 1;
  const to = Math.min(total, filter.page * PAGE_SIZE);
  const button = 'inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-medium';
  return (
    <nav aria-label="Pages" className="mt-4 flex items-center justify-between text-sm text-ink-soft">
      <p>{from}–{to} of {total.toLocaleString('en-IN')}</p>
      <div className="flex gap-2">
        {filter.page > 1
          ? <Link href={leadsUrl(filter, { page: filter.page - 1 })} className={`${button} text-ink hover:border-brand`}><ChevronLeft className="h-4 w-4" aria-hidden />Newer</Link>
          : <span className={`${button} opacity-40`}><ChevronLeft className="h-4 w-4" aria-hidden />Newer</span>}
        {filter.page < pages
          ? <Link href={leadsUrl(filter, { page: filter.page + 1 })} className={`${button} text-ink hover:border-brand`}>Older<ChevronRight className="h-4 w-4" aria-hidden /></Link>
          : <span className={`${button} opacity-40`}>Older<ChevronRight className="h-4 w-4" aria-hidden /></span>}
      </div>
    </nav>
  );
}

