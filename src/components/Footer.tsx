import Link from 'next/link';
import { BadgeCheck, Mail, MapPin, Phone } from 'lucide-react';
import { FEATURES } from '@/lib/features';
import { INDUSTRIES } from '@/lib/industries';
import { cityBySlug, cityPath } from '@/lib/locations';
import { BRAND, LOGINS, TRIAL_URL } from '@/lib/site';
import { TOOLS } from '@/lib/tools';
import { AppBadges } from './AppBadges';
import { Logo } from './Logo';

// Every feature, industry, top city and tool is linked here, so each page gets internal links from the whole site.
const FOOTER_CITIES = ['noida', 'gurugram', 'mumbai', 'pune', 'bengaluru', 'hyderabad', 'chennai', 'kolkata', 'ahmedabad'];

type FooterLink = { href: string; label: string };

export function Footer() {
  const cities: FooterLink[] = FOOTER_CITIES.map((slug) => cityBySlug(slug)).filter((city) => city !== undefined)
    .map((city) => ({ href: cityPath(city), label: city.name }));
  const columns: { title: string; links: FooterLink[]; more?: FooterLink }[] = [
    { title: 'Product', links: FEATURES.map((item) => ({ href: `/features/${item.slug}`, label: item.name })), more: { href: '/features', label: 'All features' } },
    { title: 'Industries', links: INDUSTRIES.map((item) => ({ href: `/hrms-for/${item.slug}`, label: item.name })), more: { href: '/hrms-for', label: 'All industries' } },
    { title: 'Cities', links: cities, more: { href: '/hrms-software', label: 'All states & cities' } },
    { title: 'Free tools', links: [...TOOLS.map((item) => ({ href: `/${item.slug}`, label: item.name })), { href: '/professional-tax', label: 'Professional tax by state' }], more: { href: '/tools', label: 'All tools' } },
  ];

  return (
    <footer className="cv-auto bg-navy-deep text-white [contain-intrinsic-size:auto_640px]">
      <div className="wrap">
        <div className="grid gap-12 pt-16 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo height={26} onDark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{BRAND.tagline}: face-verified attendance, leave, one-click payroll and labour-code compliance in one system.</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li><a href={BRAND.phoneHref} className="flex items-center gap-3 text-white/80 hover:text-white" data-track="call_click"><Phone className="h-4 w-4 text-teal-300" aria-hidden />{BRAND.phone}</a></li>
              <li><a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 text-white/80 hover:text-white" data-track="email_click"><Mail className="h-4 w-4 text-teal-300" aria-hidden />{BRAND.email}</a></li>
              <li className="flex gap-3 text-white/60"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden /><address className="not-italic">{BRAND.address.full}</address></li>
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70">
              <BadgeCheck className="h-4 w-4 text-teal-300" aria-hidden />Empanelled with {BRAND.empanelment.join(' & ')}
            </p>
            <p className="mt-8 text-xs font-semibold tracking-widest text-white uppercase">Get the GreenHR app</p>
            <AppBadges className="mt-3" />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="text-xs font-semibold tracking-widest text-white uppercase">{column.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.links.map((link) => <li key={link.href}><Link href={link.href} className="text-white/60 transition hover:text-white">{link.label}</Link></li>)}
                  {column.more && <li className="pt-1"><Link href={column.more.href} className="font-medium text-teal-300 hover:text-teal-200">{column.more.label} →</Link></li>}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.company} All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/free-hrms-software" className="hover:text-white">Free HRMS software</Link></li>
            <li><a href={TRIAL_URL} target="_blank" rel="noopener" className="hover:text-white" data-track="trial_click">Start free trial</a></li>
            {LOGINS.map((item) => <li key={item.key}><a href={item.href} rel="nofollow" className="hover:text-white" data-track={`login_${item.key}_click`}>{item.label} ({item.tag})</a></li>)}
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/hi" hrefLang="hi-IN" lang="hi" className="hover:text-white">हिंदी</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
