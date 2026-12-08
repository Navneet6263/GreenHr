'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { MenuSection } from '@/lib/menu';

type Props = {
  sections: MenuSection[];
  links: { href: string; label: string }[];
  trial: { href: string; days: number };
};

/** Below xl: a "Menu" button that opens every page, grouped like the desktop mega menu, in one scrollable panel. */
export function MobileMenu({ sections, links, trial }: Props) {
  const [open, setOpen] = useState(false);
  // Panel starts right under the header (whose height changes with the launch bar above it).
  const [top, setTop] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" onClick={(event) => { setTop(event.currentTarget.closest('header')?.getBoundingClientRect().bottom ?? 0); setOpen(!open); }} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
        className="grid h-10 w-10 place-items-center rounded-lg text-ink transition hover:bg-canvas xl:hidden">
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>
      {open && (
        <div id="mobile-menu" style={{ top }} className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-line bg-white xl:hidden">
          <nav aria-label="All pages" className="mx-auto max-w-2xl px-4 pt-2 pb-28">
            {sections.map((section) => (
              <details key={section.key} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {section.label}<ChevronDown className="h-5 w-5 text-ink-soft transition group-open:rotate-180" aria-hidden />
                </summary>
                <div className="space-y-5 pb-5">
                  {section.groups.map((group) => (
                    <div key={group.title}>
                      <p className="pb-1.5 text-[11px] font-semibold tracking-wider text-ink-soft uppercase">{group.title}</p>
                      <ul className={`grid gap-x-4 ${group.links.length > 6 && !group.links[0]?.text ? 'grid-cols-2' : 'grid-cols-1'}`}>
                        {group.links.map((link) => (
                          <li key={link.href}><Link href={link.href} onClick={close} className="block py-2 text-sm text-ink hover:text-brand">{link.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link href={section.href} onClick={close} className="inline-block text-sm font-semibold text-brand">{section.all} →</Link>
                </div>
              </details>
            ))}
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={close} className="block border-b border-line py-4 text-base font-semibold text-ink">{link.label}</Link>
            ))}
            <Link href="/hi" hrefLang="hi-IN" lang="hi" onClick={close} className="block border-b border-line py-4 text-base font-semibold text-ink">हिंदी</Link>
          </nav>
          <div className="fixed inset-x-0 bottom-0 grid grid-cols-2 gap-3 border-t border-line bg-white p-4">
            <Link href="/contact" onClick={close} className="btn-outline py-3" data-track="demo_click">Book demo</Link>
            <a href={trial.href} target="_blank" rel="noopener" className="btn-primary py-3" data-track="trial_click">Free trial · {trial.days} days</a>
          </div>
        </div>
      )}
    </>
  );
}
