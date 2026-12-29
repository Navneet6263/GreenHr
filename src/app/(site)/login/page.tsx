import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, LifeBuoy, LogIn, Rocket, UserRound } from 'lucide-react';
import { AppBadges } from '@/components/AppBadges';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList } from '@/components/Sections';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { BRAND, DEMO_URL, LOGINS, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

// People search "green hr login" / "greenhr login" (Search Console, Dec 2026). Until now there was no page for it,
// only the header menu, so Google showed the ESS feature page instead. This page answers that search directly.

const TITLE = 'GreenHR Login: Employee (ESS) & Company HR Login';
const DESCRIPTION = 'Sign in to GreenHR. Employees: payslips, leave and attendance on the ESS portal. Companies: HR, payroll and admin. Get the GreenHR app on Android and iOS.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['GreenHR login', 'Green HR login', 'GreenHR ESS login', 'GreenHR employee login', 'GreenHR HR login', 'GreenHR app'],
  alternates: { canonical: '/login' },
  openGraph: og(TITLE, DESCRIPTION, '/login'),
};

const ICONS = { ess: UserRound, hr: Building2 } as const;
const WHO = { ess: 'For employees', hr: 'For HR, payroll and admins' } as const;

const HELP = [
  { icon: UserRound, title: 'Employees', text: 'Your company’s HR team creates your GreenHR account and shares your login details. Forgot your password? Ask your HR team first.' },
  { icon: LifeBuoy, title: 'HR and admins', text: `Can’t get into your company account? Call GreenHR support on ${BRAND.phone} or email ${BRAND.email}.` },
  { icon: Rocket, title: 'New to GreenHR', text: `No account yet? Register your company for a ${TRIAL_DAYS}-day free trial. Your login ID and password come to your email.` },
];

const FAQS = [
  { q: 'Which GreenHR login should I use?', a: 'Use Employee login (ESS) to see your payslips, leave and attendance. Use Company login (HR) if you run HR, payroll or admin work for your company.' },
  { q: 'Where do I get my GreenHR login ID?', a: `Employees get it from their company’s HR team. A company gets its login ID and password by email after registering for the ${TRIAL_DAYS}-day free trial.` },
  { q: 'Is there a GreenHR mobile app?', a: 'Yes. The GreenHR app is on Android and iOS, alongside the web login.' },
  { q: 'I can’t sign in. Who should I contact?', a: `Employees should contact their company’s HR team. HR admins can reach GreenHR support on ${BRAND.phone} or ${BRAND.email}.` },
];

function LoginCards() {
  return (
    <div className="grid gap-4">
      {LOGINS.map((item) => {
        const Icon = ICONS[item.key];
        return (
          <a key={item.key} href={item.href} rel="nofollow" data-track={`login_page_${item.key}_click`}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg hover:shadow-navy/5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><Icon className="h-6 w-6" aria-hidden /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-ink-soft">{WHO[item.key]}</span>
              <span className="flex items-center gap-2 text-lg font-semibold text-ink">{item.label}<span className="rounded bg-canvas px-1.5 py-0.5 text-[10px] font-bold text-ink-soft">{item.tag}</span></span>
              <span className="block text-sm text-ink-soft">{item.text}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink-soft transition group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
          </a>
        );
      })}
    </div>
  );
}

export default function LoginPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Login', path: '/login' }]), faqLd(FAQS)]} />
      <PageHero crumbs={[{ label: 'Login' }]} eyebrow={{ icon: <LogIn className="h-3.5 w-3.5" aria-hidden />, text: 'Sign in to GreenHR' }}
        title="GreenHR login"
        subtitle="Choose your login. Employees sign in to the self-service portal (ESS); HR teams and admins sign in to the company account."
        actions={<AppBadges />}
        aside={<LoginCards />} />

      <section className="py-16">
        <div className="wrap">
          <h2 className="h2 mb-8">Trouble signing in?</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {HELP.map((item) => (
              <li key={item.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><item.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-soft">
            Looking for GreenHR for your company? <a href={TRIAL_URL} target="_blank" rel="noopener" className="font-semibold text-brand" data-track="trial_click">Start a free trial</a> or <Link href={DEMO_URL} className="font-semibold text-brand">book a demo</Link>.
          </p>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="GreenHR login: FAQs" /></div>
    </>
  );
}
