import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { requireAdmin } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { describeDbError, formatIst } from '@/lib/leadsAdmin';
import { type LinkDetail, linkDetail } from '@/lib/shortLinksDb';
import { addDays, istToday } from '@/lib/trialOptions';
import { AdminHeader } from '../../AdminHeader';
import { ErrorCard, SetupCard } from '../../AdminParts';
import { CopyButton, EditLinkForm, PublicLink } from '../LinkForms';
import { SHORT_BASE, ToggleButton, plainUrl } from '../parts';

export const metadata: Metadata = { title: 'Link report' };
export const dynamic = 'force-dynamic';

const DEVICE_LABEL: Record<string, string> = { mobile: 'Mobile', tablet: 'Tablet', desktop: 'Computer' };
const n = (value: number | null) => (value ?? 0).toLocaleString('en-IN');

/** Friendly name for where a click came from. Empty = opened from an app, a QR code, or typed. */
function sourceLabel(host: string): string {
  if (!host) return 'Direct / app / QR';
  const known: [RegExp, string][] = [[/linkedin|lnkd\.in/, 'LinkedIn'], [/facebook|fb\.|m\.me/, 'Facebook'], [/instagram/, 'Instagram'], [/whatsapp|wa\.me/, 'WhatsApp'],
    [/google\./, 'Google'], [/bing\./, 'Bing'], [/t\.co$|twitter|x\.com/, 'X (Twitter)'], [/youtube/, 'YouTube'], [/mail|outlook/, 'Email']];
  const hit = known.find(([pattern]) => pattern.test(host));
  return hit ? `${hit[1]} (${host})` : host;
}

export default async function LinkReport({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const linkId = Number((await params).id);
  if (!Number.isInteger(linkId) || linkId <= 0) notFound();

  let data: LinkDetail | null = null;
  let error: string | null = null;
  if (dbConfigured()) {
    try {
      data = await linkDetail(linkId);
    } catch (caught) {
      console.error('[admin/links] report failed:', (caught as Error).message);
      error = describeDbError(caught);
    }
    if (!error && !data) notFound();
  }

  return (
    <>
      <AdminHeader active="links" username={admin.username} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Link href="/admin/links" className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-brand"><ChevronLeft className="h-4 w-4" aria-hidden />All short links</Link>
        {!dbConfigured() ? <SetupCard /> : error ? <ErrorCard message={error} /> : data && <Report data={data} />}
      </main>
    </>
  );
}

function Report({ data }: { data: LinkDetail }) {
  const { link } = data;
  const short = `${SHORT_BASE}${link.Slug}`;
  const tiles = [
    { label: 'Total clicks', value: link.Total },
    { label: 'Unique people', value: link.Unique },
    { label: 'Today', value: link.Today },
    { label: 'Last 7 days', value: link.Week },
    { label: 'Last 30 days', value: link.Month },
    ...(link.Leads === null ? [] : [{ label: 'Leads from it', value: link.Leads }]),
  ];

  // Last 30 India dates, oldest first, with 0 for days without clicks.
  const today = istToday();
  const byDay = new Map(data.days.map((row) => [row.day, row.clicks]));
  const days = Array.from({ length: 30 }, (_, index) => {
    const day = addDays(today, index - 29);
    return { day, clicks: byDay.get(day) ?? 0 };
  });
  const peak = Math.max(1, ...days.map((row) => row.clicks));
  const deviceTotal = data.devices.reduce((sum, row) => sum + row.clicks, 0);
  const sourceTotal = data.sources.reduce((sum, row) => sum + row.clicks, 0);
  const shortDate = (iso: string) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

  return (
    <>
      <section className="mt-4 flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold break-all text-ink">{plainUrl(short)}</h1>
            <CopyButton text={short} />
            {!link.IsActive && <span className="rounded bg-canvas px-2 py-0.5 text-xs font-medium text-ink-soft">Paused</span>}
          </div>
          <div className="mt-2"><PublicLink linkId={link.LinkId} url={link.PublicUrl} /></div>
          <p className="mt-1 text-sm break-all text-ink-soft">→ {link.TargetUrl}</p>
          <p className="mt-1 text-xs text-ink-soft">Made {formatIst(link.CreatedAt)}{link.CreatedBy ? ` by ${link.CreatedBy}` : ''}{link.LastClick ? ` · last click ${formatIst(link.LastClick)}` : ''}</p>
        </div>
        <ToggleButton linkId={link.LinkId} active={link.IsActive} />
      </section>

      <section aria-label="Totals" className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-2xl font-bold text-ink tabular-nums">{n(tile.value)}</p>
            <p className="text-sm text-ink-soft">{tile.label}</p>
          </div>
        ))}
      </section>

      <section aria-label="Clicks per day" className="mt-4 rounded-2xl border border-line bg-white p-5">
        <h2 className="font-semibold text-ink">Clicks per day <span className="text-sm font-normal text-ink-soft">· last 30 days, India time</span></h2>
        <div className="mt-4 flex h-40 items-end gap-[3px]" role="img" aria-label={`Clicks per day for the last 30 days, highest ${peak}`}>
          {days.map((row) => (
            <div key={row.day} className="group relative flex h-full flex-1 items-end" title={`${shortDate(row.day)}: ${row.clicks}`}>
              <div className={`w-full rounded-t ${row.clicks ? 'bg-brand' : 'bg-line'}`} style={{ height: row.clicks ? `${Math.max(6, (row.clicks / peak) * 100)}%` : '2px' }} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-ink-soft"><span>{shortDate(days[0].day)}</span><span>Today</span></div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Breakdown title="Device" total={deviceTotal} rows={data.devices.map((row) => ({ label: DEVICE_LABEL[row.device] ?? row.device, clicks: row.clicks }))} />
        <Breakdown title="Came from" total={sourceTotal} note="Apps like WhatsApp and LinkedIn often do not say where a click came from, so those show as Direct."
          rows={data.sources.map((row) => ({ label: sourceLabel(row.source), clicks: row.clicks }))} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section aria-label="Latest clicks" className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-semibold text-ink">Latest clicks</h2>
          {data.recent.length === 0 ? <p className="mt-3 text-sm text-ink-soft">No clicks yet. Share the short link and check back.</p> : (
            <ul className="mt-3 divide-y divide-line text-sm">
              {data.recent.map((row, index) => (
                <li key={index} className="flex justify-between gap-3 py-2">
                  <span className="text-ink tabular-nums">{formatIst(row.ClickedAt)}</span>
                  <span className="truncate text-ink-soft">{DEVICE_LABEL[row.Device] ?? row.Device} · {sourceLabel(row.RefHost ?? '')}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section aria-label="Edit link" className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-semibold text-ink">Change where it goes</h2>
          <p className="mt-1 mb-4 text-sm text-ink-soft">The short link stays the same, so links already shared or printed keep working. Old clicks stay in the report.</p>
          <EditLinkForm linkId={link.LinkId} target={link.TargetUrl} note={link.Note} />
        </section>
      </div>
    </>
  );
}

function Breakdown({ title, rows, total, note }: { title: string; rows: { label: string; clicks: number }[]; total: number; note?: string }) {
  return (
    <section aria-label={title} className="rounded-2xl border border-line bg-white p-5">
      <h2 className="font-semibold text-ink">{title}</h2>
      {rows.length === 0 ? <p className="mt-3 text-sm text-ink-soft">No clicks yet.</p> : (
        <ul className="mt-3 space-y-2.5">
          {rows.map((row) => {
            const share = total ? Math.round((row.clicks / total) * 100) : 0;
            return (
              <li key={row.label}>
                <div className="flex justify-between gap-3 text-sm"><span className="truncate text-ink">{row.label}</span><span className="shrink-0 text-ink-soft tabular-nums">{n(row.clicks)} · {share}%</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-canvas"><div className="h-full rounded-full bg-brand" style={{ width: `${share}%` }} /></div>
              </li>
            );
          })}
        </ul>
      )}
      {note && <p className="mt-3 text-xs text-ink-soft">{note}</p>}
    </section>
  );
}
