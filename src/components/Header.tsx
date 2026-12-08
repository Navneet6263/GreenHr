import Link from 'next/link';
import { CalendarCheck } from 'lucide-react';
import { NAV, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';
import { LoginMenu } from './LoginMenu';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" aria-label="GreenHR home" className="shrink-0"><Logo height={28} priority /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-ink-soft xl:flex">
          {NAV.map((item) => <Link key={item.href} href={item.href} className="hover:text-brand">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link href="/hi" hrefLang="hi-IN" lang="hi" className="btn-ghost hidden text-ink-soft md:inline-flex">हिंदी</Link>
          <LoginMenu />
          <Link href="/contact" className="btn-outline hidden sm:inline-flex" data-track="demo_click">
            <CalendarCheck className="mr-1.5 h-4 w-4" aria-hidden />Book demo
          </Link>
          <a href={TRIAL_URL} className="btn-primary px-3 shadow-md shadow-brand/20 sm:px-4" data-track="trial_click">
            <span className="sm:hidden">Free trial</span>
            <span className="hidden sm:inline">Start free trial</span>
            <span className="ml-2 hidden rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide uppercase sm:inline">{TRIAL_DAYS} days</span>
          </a>
        </div>
      </div>
      <nav aria-label="Main mobile" className="wrap flex gap-4 overflow-x-auto pb-2 text-sm text-ink-soft xl:hidden">
        {NAV.map((item) => <Link key={item.href} href={item.href} className="shrink-0 hover:text-brand">{item.label}</Link>)}
        <Link href="/contact" className="shrink-0 font-medium text-brand sm:hidden">Book demo</Link>
      </nav>
    </header>
  );
}
