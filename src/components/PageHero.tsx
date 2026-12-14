import Link from 'next/link';
import { Check } from 'lucide-react';

const gridBg = {
  backgroundImage: 'linear-gradient(to right, rgb(15 23 42 / .05) 1px, transparent 1px), linear-gradient(to bottom, rgb(15 23 42 / .05) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
};

/**
 * The standard top of every inner page. Content sits on the same `wrap` grid as the sections below it,
 * so the left edges line up. With an `aside`, the hero splits into text + visual.
 */
export function PageHero({ crumbs, eyebrow, title, subtitle, points, actions, aside, footer }: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: { icon?: React.ReactNode; text: string };
  title: React.ReactNode;
  subtitle: React.ReactNode;
  points?: string[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  /** Full-width row under the hero text, e.g. stat cards or quick links. */
  footer?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-linear-to-b from-brand-soft/70 via-white to-white">
      <div aria-hidden className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" style={gridBg} />
      <div aria-hidden className="absolute -top-40 -right-40 -z-10 h-[420px] w-[420px] rounded-full bg-brand/15 blur-3xl" />
      {/* Breadcrumb on its own row right under the header, so a tall aside (form, tiles) never pushes it down. */}
      <nav aria-label="Breadcrumb" className="wrap pt-6 text-xs text-ink-soft sm:pt-8">
        <Link href="/" className="hover:text-brand">Home</Link>
        {crumbs.map((item) => <span key={item.label}> / {item.href ? <Link href={item.href} className="hover:text-brand">{item.label}</Link> : <span className="text-ink">{item.label}</span>}</span>)}
      </nav>
      <div className={`wrap grid items-start gap-12 pt-5 pb-12 sm:pb-16 ${aside ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
        <div className={aside ? '' : 'max-w-3xl'}>
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-dark shadow-sm ring-1 ring-brand/15">
              {eyebrow.icon}{eyebrow.text}
            </p>
          )}
          <h1 className="h1">{title}</h1>
          <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{subtitle}</div>
          {points && points.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
              {points.map((point) => <li key={point} className="flex items-center gap-1.5"><Check className="h-4 w-4 rounded-full bg-brand-soft p-0.5 text-brand" aria-hidden />{point}</li>)}
            </ul>
          )}
          {actions && <div className="mt-8">{actions}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
      {footer && <div className="wrap pb-12 sm:pb-16">{footer}</div>}
    </section>
  );
}

/** Small stat/fact tiles for hero footers. Values must be real (from data), never invented. */
export function FactTiles({ items }: { items: { value: React.ReactNode; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-line bg-white/80 p-4 shadow-sm backdrop-blur">
          <dd className="text-2xl font-bold tracking-tight text-ink">{item.value}</dd>
          <dt className="mt-1 text-xs text-ink-soft">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Cards with an icon, used by the hub pages. */
export function IconCards({ items, columns = 3 }: { items: { href: string; icon: React.ReactNode; title: string; text: string; bullets?: string[]; tag?: string }[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[columns];
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="reveal group relative flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-xl hover:shadow-navy/5">
          {item.tag && <span className="absolute top-5 right-5 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">{item.tag}</span>}
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">{item.icon}</span>
          <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
          {item.bullets && (
            <ul className="mt-4 space-y-1.5 text-sm text-ink">
              {item.bullets.map((bullet) => <li key={bullet} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />{bullet}</li>)}
            </ul>
          )}
          <span className="mt-auto pt-5 text-sm font-semibold text-brand">Open <span className="inline-block transition group-hover:translate-x-1">→</span></span>
        </Link>
      ))}
    </div>
  );
}
