import Link from 'next/link';
import { CalendarCheck } from 'lucide-react';
import { MENU, MENU_LINKS } from '@/lib/menu';
import { TRIAL_DAYS, TRIAL_URL } from '@/lib/site';
import { LoginMenu } from './LoginMenu';
import { Logo } from './Logo';
import { MegaMenu } from './nav/MegaMenu';
import { MobileMenu } from './nav/MobileMenu';

// Solid background (no backdrop blur): a blur would make the fixed mobile menu and login menu position against the header.
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap relative flex h-16 items-center justify-between gap-2">
        <Link href="/" aria-label="GreenHR home" className="shrink-0 [&_img]:h-6 [&_img]:w-auto sm:[&_img]:h-7"><Logo height={28} priority /></Link>
        <MegaMenu />
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/hi" hrefLang="hi-IN" lang="hi" className="btn-ghost hidden text-ink-soft md:inline-flex xl:hidden">हिंदी</Link>
          <LoginMenu />
          <Link href="/contact" className="btn-outline hidden whitespace-nowrap sm:inline-flex" data-track="demo_click">
            <CalendarCheck className="mr-1.5 h-4 w-4" aria-hidden />Book demo
          </Link>
          <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary px-3 whitespace-nowrap shadow-md shadow-brand/20 sm:px-4" data-track="trial_click">
            <span className="sm:hidden">Free trial</span>
            <span className="hidden sm:inline">Start free trial</span>
            <span className="ml-2 hidden rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide uppercase sm:inline">{TRIAL_DAYS} days</span>
          </a>
          <MobileMenu sections={MENU} links={MENU_LINKS} trial={{ href: TRIAL_URL, days: TRIAL_DAYS }} />
        </div>
      </div>
    </header>
  );
}
