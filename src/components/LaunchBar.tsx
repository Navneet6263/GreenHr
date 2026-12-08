import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { BRAND, TRIAL_DAYS, TRIAL_PATH } from '@/lib/site';

/** Thin strip above the header: launch message + helpline, on every public page. */
export function LaunchBar() {
  return (
    <div className="bg-navy-deep text-white">
      <div className="wrap flex h-9 items-center justify-between gap-4 text-xs">
        <Link href={TRIAL_PATH} className="group flex min-w-0 items-center gap-2" data-track="launchbar_click">
          <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">New</span>
          <span className="truncate text-white/85 group-hover:text-white">
            <span className="hidden sm:inline">GreenHR is here: HRMS &amp; payroll built for India’s new labour codes. </span>
            <span className="sm:hidden">HRMS built for the new labour codes. </span>
            <span className="font-semibold text-white">Try it free for {TRIAL_DAYS} days</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/70 transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <a href={BRAND.phoneHref} className="flex items-center gap-1.5 text-white/80 hover:text-white" data-track="call_click"><Phone className="h-3.5 w-3.5 text-teal-300" aria-hidden />{BRAND.phone}</a>
          <a href={`mailto:${BRAND.email}`} className="flex items-center gap-1.5 text-white/80 hover:text-white" data-track="email_click"><Mail className="h-3.5 w-3.5 text-teal-300" aria-hidden />{BRAND.email}</a>
        </div>
      </div>
    </div>
  );
}
