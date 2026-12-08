import Link from 'next/link';
import { NAV, TRIAL_PATH } from '@/lib/site';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="GreenHR home" className="shrink-0"><Logo height={28} priority /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-ink-soft lg:flex">
          {NAV.map((item) => <Link key={item.href} href={item.href} className="hover:text-brand">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/hi" hrefLang="hi-IN" lang="hi" className="btn-ghost hidden text-ink-soft md:inline-flex">हिंदी</Link>
          <Link href={TRIAL_PATH} className="btn-primary" data-track="trial_click"><span className="sm:hidden">Free trial</span><span className="hidden sm:inline">Start free trial</span></Link>
        </div>
      </div>
      <nav aria-label="Main mobile" className="wrap flex gap-4 overflow-x-auto pb-2 text-sm text-ink-soft lg:hidden">
        {NAV.map((item) => <Link key={item.href} href={item.href} className="shrink-0 hover:text-brand">{item.label}</Link>)}
      </nav>
    </header>
  );
}
