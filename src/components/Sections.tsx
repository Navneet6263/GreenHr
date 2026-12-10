import Link from 'next/link';
import { Phone, Plus } from 'lucide-react';
import type { Faq } from '@/lib/features';
import { BRAND, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

/** Primary = book a demo (jumps to the on-page form when there is one), secondary = start a trial. */
export function CtaButtons({ dark = false, demoHref = '/contact', lang = 'en' }: { dark?: boolean; demoHref?: string; lang?: 'en' | 'hi' }) {
  const hi = lang === 'hi';
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={demoHref} className="btn-primary px-5 py-3" data-track="demo_click">{hi ? 'फ्री डेमो बुक करें' : 'Book a free demo'}</Link>
      <a href={TRIAL_URL} target="_blank" rel="noopener" className={`${dark ? 'btn-outline-light' : 'btn-outline'} px-5 py-3`} data-track="trial_click">{hi ? `${TRIAL_DAYS} दिन का फ्री ट्रायल` : `Start ${TRIAL_DAYS}-day free trial`}</a>
    </div>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-xs text-ink-soft">
      <Link href="/" className="hover:text-brand">Home</Link>
      {items.map((item) => <span key={item.label}> / {item.href ? <Link href={item.href} className="hover:text-brand">{item.label}</Link> : <span className="text-ink">{item.label}</span>}</span>)}
    </nav>
  );
}

const FAQ_COPY = {
  en: { eyebrow: 'FAQ', help: 'Can’t find your answer? The GreenHR team will help.', ask: 'Ask a question', call: 'Call us' },
  hi: { eyebrow: 'सवाल-जवाब', help: 'जवाब नहीं मिला? GreenHR टीम मदद करेगी।', ask: 'सवाल पूछें', call: 'कॉल करें' },
};

/** FAQ: heading + help on the left, accordion cards on the right. <details> keeps every answer in the HTML for Google, with no JavaScript. */
export function FaqList({ faqs, title = 'Frequently asked questions', lang = 'en', id }: { faqs: Faq[]; title?: string; lang?: 'en' | 'hi'; id?: string }) {
  const t = FAQ_COPY[lang];
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2 mt-2">{title}</h2>
          <p className="mt-4 text-ink-soft">{t.help}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-outline" data-track="faq_contact_click">{t.ask}</Link>
            <a href={BRAND.phoneHref} className="btn-ghost text-brand" data-track="call_click"><Phone className="mr-1.5 h-4 w-4" aria-hidden />{t.call}</a>
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((item, index) => (
            <details key={item.q} open={index === 0} className="reveal group rounded-2xl border border-line bg-white px-5 transition open:border-brand/30 open:shadow-lg open:shadow-navy/5 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition group-open:rotate-45 group-open:bg-brand group-open:text-white" aria-hidden>
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="-mt-1 pr-10 pb-5 text-sm leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Ready to simplify HR?', text = 'Start a 7-day free trial or book a demo with the GreenHR team.' }: { title?: string; text?: string }) {
  return (
    <section className="bg-navy py-14 text-white">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div><h2 className="text-2xl font-bold">{title}</h2><p className="mt-2 text-white/75">{text}</p></div>
        <CtaButtons dark />
      </div>
    </section>
  );
}

export function LinkGrid({ title, links }: { title: string; links: { href: string; label: string; text?: string }[] }) {
  return (
    <section className="py-14">
      <div className="wrap">
        <h2 className="h2 mb-6">{title}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="reveal group block rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-xl hover:shadow-navy/5">
              <p className="flex items-center justify-between gap-3 font-semibold text-ink">{link.label}<span className="text-brand transition group-hover:translate-x-1" aria-hidden>→</span></p>
              {link.text && <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{link.text}</p>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
