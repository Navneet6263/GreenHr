import type { Metadata } from 'next';
import Link from 'next/link';
import { BadgeCheck, CalendarClock, Fingerprint, IndianRupee, MapPin, Phone, Settings2, ShieldCheck, Smartphone, UsersRound } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { FaqList } from '@/components/Sections';
import { TrialForm } from '@/components/trial/TrialForm';
import type { Faq } from '@/lib/featureTypes';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { BRAND } from '@/lib/site';
import { TRIAL_LISTS } from '@/lib/trialLists';

const DESCRIPTION = 'Start a 7-day GreenHR HRMS free trial: pick the HR, attendance and payroll modules you want and a setup-call time. Set up with your own rules.';

export const metadata: Metadata = {
  title: { absolute: 'HRMS Free Trial: Try GreenHR Free for 7 Days' },
  description: DESCRIPTION,
  keywords: ['HRMS free trial', '7 day free trial HRMS', 'payroll software free trial', 'HR software free trial India', 'attendance software trial', 'GreenHR trial'],
  alternates: { canonical: '/start-free-trial' },
  openGraph: og('Try GreenHR free for 7 days', DESCRIPTION, '/start-free-trial'),
};

const TRY = [
  { icon: <Fingerprint className="h-5 w-5" aria-hidden />, title: 'Face & geo-fenced attendance', text: 'Selfie punch-in that checks the face and the location.' },
  { icon: <IndianRupee className="h-5 w-5" aria-hidden />, title: 'One-click payroll', text: 'PF, ESIC, PT and TDS worked out in the same run.' },
  { icon: <CalendarClock className="h-5 w-5" aria-hidden />, title: 'Leave your way', text: 'Your own leave types, carry-forward and monthly auto-credit.' },
  { icon: <Smartphone className="h-5 w-5" aria-hidden />, title: 'Employee app', text: `${BRAND.apps}: payslips, leave and attendance for every employee.` },
];

const HOW = [
  { icon: <Settings2 className="h-4 w-4" aria-hidden />, title: 'Tell us your setup', text: 'Company, team size and the modules you want.' },
  { icon: <Phone className="h-4 w-4" aria-hidden />, title: 'Pick a call time', text: 'Choose a date and slot that suits you, in English or Hindi.' },
  { icon: <UsersRound className="h-4 w-4" aria-hidden />, title: 'Try it with your team', text: 'Set up with your own rules, then let your team use it.' },
];

const FAQS: Faq[] = [
  { q: 'How long is the free trial?', a: 'Seven days. Choose a setup-call time in the form; the GreenHR team sets up your company with your own rules, so you can spend those 7 days on real attendance, leave and payroll work.' },
  { q: 'What happens after I send the form?', a: 'The GreenHR team confirms your chosen slot by call or WhatsApp. On that call they help set up your company in GreenHR with your own leave rules, shifts and salary structure, so the trial looks like your real HR, not a sample company.' },
  { q: 'Can I try it with my own employees?', a: 'Yes. You can start with a few employees or your whole team. Trying it with real attendance, leave and salary data is the quickest way to see if GreenHR fits.' },
  { q: 'Which modules can I try?', a: 'Pick any of them in the form: payroll, statutory compliance, face and geo-fenced attendance, leave, field tracking, performance (KPI) reviews, recruitment and onboarding, and the employee self-service app.' },
  { q: 'I would like to see a demo before a trial.', a: 'Sure. Book a free demo from the contact page and the team will show GreenHR on a call first. You can start the trial after that.' },
  { q: 'Can the setup call be in Hindi?', a: 'Yes. Choose Hindi as the call language in the last step of the form.' },
];

export default function StartFreeTrialPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Start free trial', path: '/start-free-trial' }]), faqLd(FAQS)]} />
      <section className="relative isolate overflow-hidden border-b border-line bg-linear-to-b from-brand-soft/70 via-white to-white">
        <div aria-hidden className="absolute -top-40 -left-40 -z-10 h-[460px] w-[460px] rounded-full bg-brand/15 blur-3xl" />
        <div aria-hidden className="absolute top-1/3 -right-40 -z-10 h-[380px] w-[380px] rounded-full bg-accent/10 blur-3xl" />
        <div className="wrap grid gap-10 pt-8 pb-10 sm:pt-10 sm:pb-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-ink-soft">
              <Link href="/" className="hover:text-brand">Home</Link> / <span className="text-ink">Start free trial</span>
            </nav>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-dark shadow-sm ring-1 ring-brand/15">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden />7-day free trial · set up with your own rules
            </p>
            <h1 className="h1">Start your <span className="text-brand">HRMS</span> free trial: <span className="whitespace-nowrap text-accent">7 days</span> of GreenHR</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              Pick the modules you want, choose a time for a short setup call, and try attendance, leave and payroll on your own company, not a demo account.
            </p>

            <dl className="mt-7 grid max-w-xl grid-cols-3 overflow-hidden rounded-2xl border border-line bg-white/80 text-center backdrop-blur">
              {[
                { value: '7 days', label: 'free trial' },
                { value: '2 min', label: 'to fill the form' },
                { value: 'EN · हिंदी', label: 'setup call' },
              ].map((item, index) => (
                <div key={item.label} className={`px-3 py-4 ${index ? 'border-l border-line' : ''}`}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd className={`text-xl font-bold sm:text-2xl ${index === 0 ? 'text-accent' : 'text-ink'}`}>{item.value}</dd>
                  <dd className="mt-0.5 text-xs text-ink-soft">{item.label}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {TRY.map((item) => (
                <li key={item.title} className="rounded-2xl border border-line bg-white/80 p-4 backdrop-blur">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">{item.icon}</span>
                  <p className="mt-3 text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>

            <ol className="relative mt-8 space-y-5 border-l border-brand/20 pl-6">
              {HOW.map((item) => (
                <li key={item.title} className="relative">
                  <span className="absolute top-0 -left-[37px] grid h-6 w-6 place-items-center rounded-full bg-brand text-white ring-4 ring-white">{item.icon}</span>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="text-sm text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-brand" aria-hidden />Empanelled with {BRAND.empanelment.join(' & ')}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" aria-hidden />Made in {BRAND.address.city}, India</span>
            </div>
            <p className="mt-4 text-sm text-ink-soft"><Link href="/free-hrms-software" className="font-semibold text-brand">What’s free in GreenHR →</Link></p>
            <p className="mt-2 text-sm text-ink-soft">Prefer to see it first? <Link href="/contact" className="font-semibold text-brand" data-track="demo_click">Book a free demo →</Link></p>
          </div>

          <div id="trial-form" className="min-w-0 scroll-mt-24">
            <TrialForm lists={TRIAL_LISTS} />
          </div>
        </div>
      </section>

      <FaqList faqs={FAQS} title="7-day free trial: common questions" />
    </>
  );
}
