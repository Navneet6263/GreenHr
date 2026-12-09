'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CalendarCheck, X } from 'lucide-react';
import { track } from './Analytics';
import { QuickDemoForm } from './QuickDemoForm';

const GREETING_KEY = 'greenhr:demo-greeting';

/**
 * "Book a demo" bubble in the bottom-right corner of every public page (where a chat widget usually sits).
 * It gives a small bounce every few seconds; clicking opens the one-question-at-a-time demo form in a chat-style panel.
 */
export function FloatingDemo({ whatsapp }: { whatsapp: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const hi = pathname === '/hi' || pathname.startsWith('/hi/');

  // A one-line greeting once per visit, a few seconds after the first page loads.
  useEffect(() => {
    let seen = true;
    try { seen = sessionStorage.getItem(GREETING_KEY) === '1'; } catch { /* storage blocked: skip the greeting */ }
    if (seen) return;
    const timer = setTimeout(() => { setGreeting(true); try { sessionStorage.setItem(GREETING_KEY, '1'); } catch { /* ignore */ } }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The contact page already has the form in its hero.
  if (pathname === '/contact') return null;

  const toggle = () => {
    if (!open) track('floating_demo_open', { page: pathname });
    setGreeting(false);
    setOpen(!open);
  };

  return (
    <div className="print:hidden">
      {open && (
        <div role="dialog" aria-label={hi ? 'फ्री डेमो बुक करें' : 'Book a free demo'}
          // Never taller than the space between the header (launch bar + header ≈ 100px) and the button, so the title bar is
          // always visible below the header; only the form scrolls on short screens. Stays under the header and mobile menu.
          className="fixed inset-x-3 bottom-24 z-30 flex max-h-[calc(100dvh-12.75rem)] animate-[fade-up_.25s_ease-out] flex-col overflow-hidden rounded-3xl shadow-2xl shadow-navy/25 sm:inset-x-auto sm:right-6 sm:w-[400px]">
          <div className="flex shrink-0 items-center justify-between bg-navy px-5 py-4 text-white">
            <div>
              <p className="font-semibold">{hi ? 'फ्री डेमो बुक करें' : 'Book a free demo'}</p>
              <p className="text-xs text-white/70">{hi ? '4 छोटे सवाल, 1 मिनट से कम' : '4 quick questions, under a minute'}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"><X className="h-4 w-4" aria-hidden /></button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white [&>form]:rounded-none [&>form]:border-0 [&>form]:shadow-none [&>div]:rounded-none [&>div]:border-0 [&>div]:shadow-none">
            <QuickDemoForm lang={hi ? 'hi' : 'en'} whatsapp={whatsapp} />
          </div>
        </div>
      )}

      {greeting && !open && (
        <div className="fixed right-5 bottom-24 z-30 max-w-[230px] animate-[fade-up_.3s_ease-out] rounded-2xl rounded-br-md border border-line bg-white py-3 pr-8 pl-4 text-sm text-ink shadow-xl shadow-navy/10 sm:right-6">
          <button type="button" onClick={() => setGreeting(false)} aria-label="Dismiss" className="absolute top-1.5 right-1.5 grid h-6 w-6 place-items-center rounded-full text-ink-soft hover:bg-canvas"><X className="h-3.5 w-3.5" aria-hidden /></button>
          <button type="button" onClick={toggle} className="text-left">
            <span className="font-semibold">{hi ? 'GreenHR को अपने डेटा पर देखें' : 'See GreenHR on your own data'}</span>
            <span className="mt-0.5 block text-xs text-ink-soft">{hi ? 'एक मिनट में फ्री डेमो बुक करें।' : 'Book a free demo in a minute.'}</span>
          </button>
        </div>
      )}

      <button type="button" onClick={toggle} aria-expanded={open} aria-haspopup="dialog" data-track="floating_demo_click"
        className={`group fixed right-4 bottom-4 z-30 flex h-14 items-center gap-2 rounded-full bg-brand pr-5 pl-4 text-white shadow-xl shadow-brand/40 transition hover:bg-brand-dark sm:right-6 sm:bottom-6 ${open ? '' : 'animate-[nudge_6s_ease-in-out_infinite]'}`}>
        {!open && <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-brand/40 [animation-duration:2.5s]" />}
        {open ? <X className="h-5 w-5" aria-hidden /> : <CalendarCheck className="h-5 w-5" aria-hidden />}
        <span className="text-sm font-semibold">{open ? (hi ? 'बंद करें' : 'Close') : (hi ? 'फ्री डेमो' : 'Book a demo')}</span>
      </button>
    </div>
  );
}
