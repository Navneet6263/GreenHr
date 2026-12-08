import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarClock, CalendarDays, ChevronLeft, ChevronRight, Database, Download, Inbox, Mail, MessageCircle, Phone, Search, TrendingUp } from 'lucide-react';
import { requireAdmin } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { type LeadFilter, RANGES, describeDbError, formatIst, parseFilter } from '@/lib/leadsAdmin';
import { addDays, formatDateLong, istToday, slotLabel } from '@/lib/trialOptions';
import { type TrialRow, dateOnly, listTrials, trialStats, upcomingCalls } from '@/lib/trialsAdmin';
import { AdminHeader } from '../AdminHeader';
import { Empty, ErrorCard, SetupCard } from '../AdminParts';

export const metadata: Metadata = { title: 'Trial requests' };
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 25;
type Filter = LeadFilter & { page: number };
type Params = Record<string, string | string[] | undefined>;

function trialsUrl(filter: Filter, change: Partial<Filter>, base = '/admin/trials'): string {
  const next = { ...filter, ...change };
  const query = new URLSearchParams();
  if (next.range !== '30d') query.set('range', next.range);
  if (next.q) query.set('q', next.q);
  if (next.page > 1) query.set('page', String(next.page));
  const text = query.toString();
  return text ? `${base}?${text}` : base;
}

const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

/** "Today", "Tomorrow" or a short date, for an India calendar date. */
function dayLabel(iso: string): string {
  const today = istToday();
  if (iso === today) return 'Today';
  if (iso === addDays(today, 1)) return 'Tomorrow';
  return new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

export default async function TrialsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const admin = await requireAdmin();
  const filter = parseFilter(await searchParams);

  let data: { rows: TrialRow[]; total: number; stats: Awaited<ReturnType<typeof trialStats>>; upcoming: TrialRow[] } | null = null;
  let error: string | null = null;
  if (dbConfigured()) {
    try {
      const [list, stats, upcoming] = await Promise.all([listTrials(filter, filter.page, PAGE_SIZE), trialStats(), upcomingCalls()]);
      data = { ...list, stats, upcoming };
    } catch (caught) {
      console.error('[admin/trials] query failed:', (caught as Error).message);
      error = describeDbError(caught);
    }
  }

  return (
    <>
      <AdminHeader active="trials" username={admin.username} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {!dbConfigured() ? <SetupCard /> : error ? <ErrorCard message={error} /> : data && (
          <>
            <section aria-label="Summary" className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Today', value: data.stats.today, icon: <CalendarDays className="h-5 w-5" aria-hidden /> },
                  { label: 'Last 7 days', value: data.stats.week, icon: <TrendingUp className="h-5 w-5" aria-hidden /> },
                  { label: 'Last 30 days', value: data.stats.month, icon: <Inbox className="h-5 w-5" aria-hidden /> },
                  { label: 'All time', value: data.stats.all, icon: <Database className="h-5 w-5" aria-hidden /> },
                ].map((tile) => (
                  <div key={tile.label} className="rounded-2xl border border-line bg-white p-5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">{tile.icon}</span>
                    <p className="mt-3 text-3xl font-bold text-ink tabular-nums">{tile.value.toLocaleString('en-IN')}</p>
                    <p className="text-sm text-ink-soft">{tile.label}</p>
                  </div>
                ))}
              </div>
              <Upcoming rows={data.upcoming} />
            </section>

            <section aria-label="Filters" className="mt-8 rounded-2xl border border-line bg-white p-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <nav aria-label="Date received" className="flex flex-wrap gap-1.5">
                  {RANGES.map((range) => (
                    <Link key={range.key} href={trialsUrl(filter, { range: range.key, page: 1 })} aria-current={range.key === filter.range ? 'page' : undefined}
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${range.key === filter.range ? 'bg-brand text-white' : 'text-ink-soft hover:bg-canvas hover:text-ink'}`}>{range.label}</Link>
                  ))}
                </nav>
                <form method="get" className="flex gap-2">
                  {filter.range !== '30d' && <input type="hidden" name="range" value={filter.range} />}
                  <label className="relative flex-1">
                    <span className="sr-only">Search</span>
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
                    <input name="q" defaultValue={filter.q} placeholder="Company, name, phone, email, city"
                      className="w-full rounded-lg border border-line py-2 pr-3 pl-9 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:w-72" />
                  </label>
                  <button type="submit" className="btn-primary">Search</button>
                </form>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm">
                <p className="text-ink-soft"><span className="font-semibold text-ink">{data.total.toLocaleString('en-IN')}</span> {data.total === 1 ? 'request' : 'requests'}
                  {filter.q && <> · <Link href={trialsUrl(filter, { q: '', page: 1 })} className="font-medium text-brand">Clear search</Link></>}
                </p>
                <a href={trialsUrl(filter, { page: 1 }, '/admin/trials/export')} className="btn-outline py-1.5"><Download className="mr-1.5 h-4 w-4" aria-hidden />Export CSV</a>
              </div>
            </section>

            {data.rows.length === 0
              ? <Empty filtered={Boolean(filter.q || filter.range !== 'all')} what="trial requests" hint="Requests from the Start free trial page will show up here." />
              : (
                <>
                  <TrialTable rows={data.rows} />
                  <Pager filter={filter} total={data.total} />
                </>
              )}
          </>
        )}
      </main>
    </>
  );
}

function Upcoming({ rows }: { rows: TrialRow[] }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-soft uppercase"><CalendarClock className="h-4 w-4 text-brand" aria-hidden />Setup calls · next 7 days</p>
      {rows.length === 0 ? <p className="mt-4 text-sm text-ink-soft">No calls requested for the coming week.</p> : (
        <ul className="mt-3 max-h-[236px] divide-y divide-line overflow-y-auto pr-1">
          {rows.map((row) => {
            const iso = dateOnly(row.PreferredDate);
            const label = dayLabel(iso);
            return (
              <li key={row.TrialId} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">{row.Company}</p>
                  <p className="truncate text-xs text-ink-soft">{row.Name} · {row.Phone}{row.CallLanguage === 'hi' ? ' · हिंदी' : ''}</p>
                </div>
                <span className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${label === 'Today' ? 'bg-accent-soft text-accent' : 'bg-brand-soft text-brand'}`} title={formatDateLong(iso)}>
                  {label} · {slotLabel(row.PreferredSlot)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function TrialTable({ rows }: { rows: TrialRow[] }) {
  return (
    <section aria-label="Trial requests" className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] text-left text-sm">
          <thead className="bg-canvas text-xs tracking-wider text-ink-soft uppercase">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Received</th>
              <th scope="col" className="px-4 py-3 font-semibold">Company</th>
              <th scope="col" className="px-4 py-3 font-semibold">Contact</th>
              <th scope="col" className="px-4 py-3 font-semibold">Setup call</th>
              <th scope="col" className="px-4 py-3 font-semibold">Modules</th>
              <th scope="col" className="px-4 py-3 font-semibold">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => {
              const iso = dateOnly(row.PreferredDate);
              const past = iso < istToday();
              const utm = [row.UtmSource, row.UtmMedium, row.UtmCampaign].filter(Boolean).join(' / ');
              return (
                <tr key={row.TrialId} className="align-top hover:bg-canvas/60">
                  <td className="px-4 py-4 whitespace-nowrap text-ink-soft">{formatIst(row.CreatedAt)}<span className="mt-1 block text-xs">GHR-T{String(row.TrialId).padStart(5, '0')}</span></td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-ink">{row.Company}</p>
                    <p className="text-xs text-ink-soft">{row.Industry} · {row.Employees} employees</p>
                    <p className="text-xs text-ink-soft">{row.City}, {row.State}</p>
                    {row.Website && <a href={row.Website} target="_blank" rel="noopener noreferrer nofollow" className="text-xs break-all text-brand">{row.Website.replace(/^https?:\/\//, '')}</a>}
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-ink">{row.Name}</p>
                    {row.Designation && <p className="text-xs text-ink-soft">{row.Designation}</p>}
                    <p className="mt-1 text-xs whitespace-nowrap text-ink tabular-nums">{row.Phone}</p>
                    <div className="mt-1.5 flex gap-1.5">
                      <a href={`tel:${row.Phone}`} className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-ink hover:border-brand hover:text-brand"><Phone className="h-3 w-3" aria-hidden />Call</a>
                      <a href={waLink(row.Phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-ink hover:border-brand hover:text-brand"><MessageCircle className="h-3 w-3" aria-hidden />WhatsApp</a>
                    </div>
                    <a href={`mailto:${row.Email}`} className="mt-1.5 flex items-center gap-1 text-xs break-all text-ink-soft hover:text-brand"><Mail className="h-3 w-3 shrink-0" aria-hidden />{row.Email}</a>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-block rounded-lg px-2.5 py-1 text-xs font-semibold ${past ? 'bg-canvas text-ink-soft' : 'bg-brand-soft text-brand'}`}>{dayLabel(iso)}</span>
                    <p className="mt-1 text-xs text-ink">{slotLabel(row.PreferredSlot)} IST</p>
                    <p className="text-xs text-ink-soft">{row.CallLanguage === 'hi' ? 'Hindi' : 'English'}</p>
                  </td>
                  <td className="max-w-[260px] px-4 py-4">
                    <div className="flex flex-wrap gap-1">{row.Modules.split(', ').map((name) => <span key={name} className="rounded bg-canvas px-1.5 py-0.5 text-xs text-ink">{name}</span>)}</div>
                    {row.PayrollToday && <p className="mt-1.5 text-xs text-ink-soft">Payroll today: {row.PayrollToday}</p>}
                    {row.Notes && (
                      <details className="mt-1.5">
                        <summary className="cursor-pointer text-xs font-medium text-brand">Notes</summary>
                        <p className="mt-1 text-xs leading-relaxed whitespace-pre-line text-ink-soft">{row.Notes}</p>
                      </details>
                    )}
                  </td>
                  <td className="max-w-[200px] px-4 py-4 text-xs">
                    {row.SourcePage && <p className="text-ink">{row.SourcePage}</p>}
                    {row.LandingPage && row.LandingPage !== row.SourcePage && <p className="text-ink-soft">Landed: {row.LandingPage}</p>}
                    {utm && <p className="mt-1"><span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">{utm}</span></p>}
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

function Pager({ filter, total }: { filter: Filter; total: number }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (pages <= 1) return null;
  const button = 'inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-medium';
  return (
    <nav aria-label="Pages" className="mt-4 flex items-center justify-between text-sm text-ink-soft">
      <p>Page {filter.page} of {pages}</p>
      <div className="flex gap-2">
        {filter.page > 1
          ? <Link href={trialsUrl(filter, { page: filter.page - 1 })} className={`${button} text-ink hover:border-brand`}><ChevronLeft className="h-4 w-4" aria-hidden />Newer</Link>
          : <span className={`${button} opacity-40`}><ChevronLeft className="h-4 w-4" aria-hidden />Newer</span>}
        {filter.page < pages
          ? <Link href={trialsUrl(filter, { page: filter.page + 1 })} className={`${button} text-ink hover:border-brand`}>Older<ChevronRight className="h-4 w-4" aria-hidden /></Link>
          : <span className={`${button} opacity-40`}>Older<ChevronRight className="h-4 w-4" aria-hidden /></span>}
      </div>
    </nav>
  );
}
