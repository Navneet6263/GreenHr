'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, ChevronDown, LogIn, UserRound } from 'lucide-react';
import { LOGINS } from '@/lib/site';

const ICONS = { ess: UserRound, hr: Building2 } as const;

/** "Login" button with a small menu: Employee login (ESS) and Company login (HR). Closes on outside click and Escape. */
export function LoginMenu() {
  const [open, setOpen] = useState(false);
  // On phones the menu is full-width just under the button (fixed), so it never runs off the screen.
  const [top, setTop] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onClick); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={(event) => { setTop(event.currentTarget.getBoundingClientRect().bottom + 8); setOpen(!open); }}
        aria-label="Login" className={`btn-ghost gap-1 px-2 whitespace-nowrap sm:px-3 ${open ? 'text-brand' : ''}`}>
        <LogIn className="h-4 w-4" aria-hidden /><span className="sr-only sm:not-sr-only">Login</span><ChevronDown className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <div role="menu" style={{ '--menu-top': `${top}px` } as React.CSSProperties}
          className="fixed inset-x-4 top-(--menu-top) z-50 rounded-2xl border border-line bg-white p-2 shadow-2xl shadow-navy/15 sm:absolute sm:inset-x-auto sm:top-full sm:right-0 sm:mt-2 sm:w-72">
          <p className="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-ink-soft uppercase">Sign in to GreenHR</p>
          {LOGINS.map((item) => {
            const Icon = ICONS[item.key];
            return (
              <a key={item.key} role="menuitem" href={item.href} rel="nofollow" data-track={`login_${item.key}_click`}
                className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-brand-soft">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><Icon className="h-5 w-5" aria-hidden /></span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink">{item.label}<span className="rounded bg-canvas px-1.5 py-0.5 text-[10px] font-bold text-ink-soft">{item.tag}</span></span>
                  <span className="block text-xs text-ink-soft">{item.text}</span>
                </span>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
