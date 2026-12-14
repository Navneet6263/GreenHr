import Link from 'next/link';
import { ArrowRight, BadgeCheck, CalendarCheck, Mail, MapPin, Phone } from 'lucide-react';
import { FEATURES } from '@/lib/features';
import { INDUSTRIES } from '@/lib/industries';
import { cityBySlug, cityPath } from '@/lib/locations';
import { BRAND, LOGINS, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';
import { AppBadges } from './AppBadges';
import { Logo } from './Logo';

// A short, curated footer: the 6 most important pages per column plus a link to the hub that lists the rest.
// Every other page is still linked from the header mega menu and from its hub page (features, industries, cities, tools),
// so nothing is orphaned. Keeping the footer short keeps it from looking like a keyword list and gives these links more weight.
const FOOTER_FEATURES = ['payroll-software', 'attendance-management-software', 'face-recognition-attendance', 'leave-management-system', 'statutory-compliance-software', 'employee-self-service-portal'];
const FOOTER_INDUSTRIES = ['manufacturing', 'it-companies', 'hospitals', 'retail', 'security-facility-services', 'startups-smes'];
const FOOTER_CITIES = ['noida', 'gurugram', 'mumbai', 'bengaluru', 'pune', 'hyderabad'];

type FooterLink = { href: string; label: string; external?: boolean; newTab?: boolean; lang?: string };

function FooterLinkItem({ link }: { link: FooterLink }) {
  const className = 'text-white/65 transition hover:text-white';
  if (link.external) {
    return <a href={link.href} className={className} {...(link.newTab ? { target: '_blank', rel: 'noopener' } : { rel: 'nofollow' })}>{link.label}</a>;
  }
  return <Link href={link.href} lang={link.lang} className={className}>{link.label}</Link>;
}

export function Footer() {
  const cities: FooterLink[] = FOOTER_CITIES.map((slug) => cityBySlug(slug)).filter((city) => city !== undefined)
    .map((city) => ({ href: cityPath(city), label: city.name }));
  const features: FooterLink[] = FOOTER_FEATURES.map((slug) => FEATURES.find((item) => item.slug === slug)).filter((item) => item !== undefined)
    .map((item) => ({ href: `/features/${item.slug}`, label: item.name }));
  const industries: FooterLink[] = FOOTER_INDUSTRIES.map((slug) => INDUSTRIES.find((item) => item.slug === slug)).filter((item) => item !== undefined)
    .map((item) => ({ href: `/hrms-for/${item.slug}`, label: item.name }));
  const columns: { title: string; links: FooterLink[]; more?: FooterLink }[] = [
    { title: 'Product', links: features, more: { href: '/features', label: 'All features' } },
    { title: 'Industries', links: industries, more: { href: '/hrms-for', label: 'All industries' } },
    { title: 'Popular cities', links: cities, more: { href: '/hrms-software', label: 'All states & cities' } },
    {
      title: 'Free tools',
      links: [
        { href: '/salary-calculator', label: 'Salary calculator' },
        { href: '/income-tax-calculator', label: 'Income tax calculator' },
        { href: '/pf-calculator', label: 'PF calculator' },
        { href: '/gratuity-calculator', label: 'Gratuity calculator' },
        { href: '/salary-slip-generator', label: 'Salary slip generator' },
        { href: '/new-labour-codes', label: 'New labour codes guide' },
      ],
      more: { href: '/tools', label: 'All tools & guides' },
    },
    {
      title: 'GreenHR',
      links: [
        { href: '/contact', label: 'Book a demo' },
        { href: TRIAL_URL, label: `Start ${TRIAL_DAYS}-day free trial`, external: true, newTab: true },
        { href: '/free-hrms-software', label: 'Free HRMS software' },
        ...LOGINS.map((item) => ({ href: item.href, label: `${item.label} (${item.tag})`, external: true })),
        { href: '/hi', label: 'हिंदी में पढ़ें', lang: 'hi' },
      ],
    },
  ];

  return (
    <footer className="cv-auto relative isolate overflow-hidden bg-navy-deep text-white [contain-intrinsic-size:auto_900px]">
      {/* Brand line on top, and two soft glows in the logo's teal and pink. */}
      <div aria-hidden className="h-1 bg-linear-to-r from-brand via-teal-400 to-accent" />
      <div aria-hidden className="absolute -top-40 -left-40 -z-10 h-[420px] w-[420px] rounded-full bg-brand/30 blur-3xl" />
      <div aria-hidden className="absolute -right-40 -bottom-48 -z-10 h-[420px] w-[420px] rounded-full bg-accent/15 blur-3xl" />

      <div className="wrap">
        {/* Talk to us */}
        <div className="mt-14 grid gap-6 rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
          <div>
            <p className="text-xl font-bold sm:text-2xl">Questions about moving your HR to GreenHR?</p>
            <p className="mt-1.5 text-sm text-white/65">Call or email the GreenHR team in Noida about attendance, leave, payroll or moving your data.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href={BRAND.phoneHref} className="group flex items-center gap-3" data-track="call_click">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-400/15 text-teal-300 transition group-hover:bg-teal-400 group-hover:text-navy-deep"><Phone className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-[11px] tracking-wider text-white/50 uppercase">Helpline</span><span className="block font-semibold">{BRAND.phone}</span></span>
            </a>
            <a href={`mailto:${BRAND.email}`} className="group flex items-center gap-3" data-track="email_click">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-400/15 text-teal-300 transition group-hover:bg-teal-400 group-hover:text-navy-deep"><Mail className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-[11px] tracking-wider text-white/50 uppercase">Email</span><span className="block font-semibold">{BRAND.email}</span></span>
            </a>
          </div>
          <div className="flex flex-wrap gap-3 lg:flex-col">
            <Link href="/contact" className="btn-primary bg-white px-5 py-3 text-navy-deep hover:bg-teal-50" data-track="demo_click"><CalendarCheck className="mr-2 h-4 w-4" aria-hidden />Book a free demo</Link>
            <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-outline-light px-5 py-3" data-track="trial_click">Start free trial<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></a>
          </div>
        </div>

        <div className="grid gap-12 pt-14 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo height={26} onDark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {BRAND.tagline}. Attendance, leave, payroll and labour-code compliance in one system, built by {BRAND.company.replace(/\.$/, '')}.
            </p>
            <div className="mt-5 flex gap-2.5 text-sm text-white/60"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden /><address className="not-italic">{BRAND.address.full}</address></div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/75 ring-1 ring-white/10">
              <BadgeCheck className="h-4 w-4 text-teal-300" aria-hidden />Empanelled with {BRAND.empanelment.join(' & ')}
            </p>
            <p className="mt-8 text-[11px] font-semibold tracking-widest text-teal-300 uppercase">Get the app</p>
            <AppBadges className="mt-3" />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {columns.map((column) => (
              <nav key={column.title} aria-label={`Footer: ${column.title}`}>
                <p className="text-[11px] font-semibold tracking-widest text-teal-300 uppercase">{column.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.links.map((link) => <li key={`${link.href}-${link.label}`}><FooterLinkItem link={link} /></li>)}
                  {column.more && <li className="pt-1"><Link href={column.more.href} className="font-medium text-white hover:text-teal-300">{column.more.label} →</Link></li>}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.company} All rights reserved.</p>
          <p>Made in {BRAND.address.city}, India · Statutory rates on this site are a guide; confirm with the authority before payroll.</p>
        </div>
      </div>
    </footer>
  );
}
