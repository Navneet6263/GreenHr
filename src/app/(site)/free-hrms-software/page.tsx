import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, BadgeCheck, Building2, Calculator, CalendarCheck, Check, CircleHelp, Gift, LogIn, MailCheck, ShieldCheck, Smartphone, X,
} from 'lucide-react';
import { Demo } from '@/components/demos/Demo';
import { FeatureIcon } from '@/components/FeatureIcon';
import { JsonLd } from '@/components/JsonLd';
import { FaqList } from '@/components/Sections';
import type { Faq } from '@/lib/featureTypes';
import { FEATURES } from '@/lib/features';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd, softwareLd } from '@/lib/schema';
import { BRAND, LOGINS, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

// SEO landing page for "free HRMS software" searches. Honest framing: every module free for 7 days,
// HR calculators free forever. Never call the product "free forever".

const PATH = '/free-hrms-software';
const DESCRIPTION = `Free HRMS software for India: try every GreenHR module free for ${TRIAL_DAYS} days. Payroll with PF, ESIC and TDS, face attendance, leave and the employee app.`;

export const metadata: Metadata = {
  title: { absolute: `Free HRMS Software in India: ${TRIAL_DAYS}-Day Free Trial | GreenHR` },
  description: DESCRIPTION,
  keywords: [
    'free HRMS software', 'free HRMS software India', 'free HR software', 'free payroll software India', 'free attendance software',
    'free HRMS for small business', 'HRMS free trial', 'free HR management software', 'free HRMS online',
  ],
  alternates: { canonical: PATH },
  openGraph: og(`Free HRMS software: try GreenHR free for ${TRIAL_DAYS} days`, DESCRIPTION, PATH),
};

const CHECKS = [
  { q: 'Does payroll handle PF, ESIC, PT and TDS?', why: 'Many free HR tools stop at attendance and leave. Statutory payroll is where Indian HR loses the most time.' },
  { q: 'Is attendance proof-based?', why: 'Face verification and geo-fencing stop buddy punching. A plain check-in button does not.' },
  { q: 'Can leave rules match your policy?', why: 'Custom leave types, carry-forward limits and monthly auto-credit, not one fixed template.' },
  { q: 'Is it ready for the new labour codes?', why: 'The 50% wage rule changes PF, gratuity and in-hand pay. Your HRMS should already follow it.' },
  { q: 'Is there an app for employees?', why: 'Payslips, leave and attendance on the phone save HR from answering the same questions every day.' },
  { q: 'Will someone help you set it up?', why: 'A trial is only useful if it runs on your real rules. Ask who sets it up and in which language.' },
];

const COMPARE = [
  { label: 'Payroll with PF, ESIC, PT, TDS', basic: false, greenhr: true },
  { label: 'Face-verified, geo-fenced attendance', basic: false, greenhr: true },
  { label: 'Custom leave types + auto-credit', basic: 'Limited', greenhr: true },
  { label: 'Form A–D registers, labour codes', basic: false, greenhr: true },
  { label: 'Employee app (Android, iOS, Web)', basic: 'Limited', greenhr: true },
  { label: 'Every module during the trial', basic: false, greenhr: true },
];

const FAQS: Faq[] = [
  { q: 'Is GreenHR free HRMS software?', a: `GreenHR is free to try for ${TRIAL_DAYS} days with every module: payroll, attendance, leave, performance, onboarding and the employee app. After the trial you pick a paid plan to keep using it. The HR calculators on this site (salary, PF, ESI, gratuity, professional tax) are free for everyone, always.` },
  { q: `What happens after the ${TRIAL_DAYS}-day free trial?`, a: 'The GreenHR team talks you through the plans that fit your headcount and modules. You decide only after you have seen it run your own attendance, leave and payroll.' },
  { q: 'Is there a free HRMS for small businesses in India?', a: `Small teams can try GreenHR free for ${TRIAL_DAYS} days. Register your company, and start with the modules you need first, such as attendance, leave and payroll.` },
  { q: 'Is there free payroll software with PF and ESIC?', a: 'Payroll with PF, ESIC, professional tax and TDS is part of the GreenHR free trial. To check one salary quickly, use the free salary, PF and ESI calculators.' },
  { q: 'Can I try face attendance and geo-fencing for free?', a: 'Yes. Face-verified attendance and geo-fenced punch-in are included in the trial, so your team can use them on their own phones.' },
  { q: 'Do I have to install anything?', a: `No. GreenHR runs in the browser, and employees use the app (${BRAND.apps}).` },
  { q: 'How do I start the free trial?', a: 'Register your company on GreenHR. Your login ID and password come to your email, and you can start using every module right away.' },
];

function Mark({ value }: { value: boolean | string }) {
  if (value === true) return <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" aria-label="Yes" /></span>;
  if (value === false) return <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-canvas text-ink-soft"><X className="h-4 w-4" aria-label="Often missing" /></span>;
  return <span className="text-xs font-medium text-ink-soft">{value}</span>;
}

export default function FreeHrmsPage() {
  return (
    <>
      <JsonLd data={[
        breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free HRMS software', path: PATH }]),
        softwareLd(DESCRIPTION, PATH, FEATURES.map((item) => item.name)),
        faqLd(FAQS),
      ]} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        <div aria-hidden className="absolute -top-40 -left-32 -z-10 h-[520px] w-[520px] rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden className="absolute -right-40 -bottom-40 -z-10 h-[460px] w-[460px] rounded-full bg-accent/25 blur-3xl" />
        <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="wrap grid items-center gap-12 pt-8 pb-14 sm:pt-10 sm:pb-20 lg:grid-cols-[1.05fr_1fr]">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-white/60">
              <Link href="/" className="hover:text-white">Home</Link> / <span className="text-white">Free HRMS software</span>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/15">
              <Gift className="h-3.5 w-3.5 text-accent" aria-hidden />Every module free for {TRIAL_DAYS} days
            </p>
            <h1 className="mt-5 text-4xl leading-[1.1] font-bold tracking-tight sm:text-6xl">
              Free HRMS software, <span className="box-decoration-clone bg-linear-to-r from-teal-300 to-accent bg-clip-text text-transparent">without the limits</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Most free HR tools stop at attendance. Try the full GreenHR HRMS free for {TRIAL_DAYS} days: payroll with PF, ESIC, PT and TDS,
              face and geo attendance, leave, KPIs and the employee app, set up on your own company.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-accent px-6 py-3.5 text-base shadow-lg shadow-accent/30 hover:bg-accent/90" data-track="trial_click">
                Start {TRIAL_DAYS}-day free trial<ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </a>
              <Link href="/contact" className="btn-outline-light px-6 py-3.5 text-base" data-track="demo_click"><CalendarCheck className="mr-2 h-4 w-4" aria-hidden />Book a demo</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-teal-300" aria-hidden />All {FEATURES.length} modules</li>
              <li className="flex items-center gap-1.5"><MailCheck className="h-4 w-4 text-teal-300" aria-hidden />Login ID by email</li>
              <li className="flex items-center gap-1.5"><Smartphone className="h-4 w-4 text-teal-300" aria-hidden />{BRAND.apps}</li>
            </ul>
          </div>
          <div className="min-w-0"><Demo name="payroll" /></div>
        </div>
      </section>

      {/* What's free */}
      <section className="py-20">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What you get free</p>
            <h2 className="h2 mt-2">The whole HRMS for {TRIAL_DAYS} days, plus tools that stay free</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="flex items-center gap-2 font-semibold text-ink"><ShieldCheck className="h-5 w-5 text-brand" aria-hidden />Free for {TRIAL_DAYS} days</p>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">Every module</span>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {FEATURES.map((feature) => (
                  <li key={feature.slug}>
                    <Link href={`/features/${feature.slug}`} className="group flex items-start gap-3 rounded-xl p-2 transition hover:bg-canvas">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><FeatureIcon name={feature.icon} className="h-4 w-4" /></span>
                      <span><span className="block text-sm font-semibold text-ink">{feature.name}</span><span className="block text-xs leading-relaxed text-ink-soft">{feature.short}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-linear-to-br from-brand to-brand-dark p-6 text-white sm:p-8">
              <p className="flex items-center gap-2 font-semibold"><Calculator className="h-5 w-5 text-teal-200" aria-hidden />Free forever</p>
              <p className="mt-2 text-sm text-white/75">HR calculators anyone can use, no sign-up needed.</p>
              <ul className="mt-6 space-y-2">
                {[...TOOLS.map((tool) => ({ href: `/${tool.slug}`, name: tool.name, text: tool.short })), { href: '/professional-tax', name: 'Professional tax by state', text: 'Slabs and a calculator for every state.' }].map((tool) => (
                  <li key={tool.href}>
                    <Link href={tool.href} className="group flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 transition hover:bg-white/20">
                      <span><span className="block text-sm font-semibold">{tool.name}</span><span className="block text-xs text-white/70">{tool.text}</span></span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer checklist */}
      <section className="cv-auto bg-canvas py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Before you pick a free HRMS</p>
            <h2 className="h2 mt-2">6 questions to ask any free HR software</h2>
            <p className="mt-3 text-ink-soft">“Free” often means a few employees, no statutory payroll and no help with setup. Check these first.</p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CHECKS.map((item, index) => (
              <li key={item.q} className="relative rounded-2xl border border-line bg-white p-6">
                <span aria-hidden className="absolute top-5 right-6 text-4xl font-bold text-brand/10">0{index + 1}</span>
                <CircleHelp className="h-6 w-6 text-brand" aria-hidden />
                <h3 className="mt-4 font-semibold text-ink">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.why}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-white">
            <table className="w-full text-sm">
              <caption className="sr-only">Typical free HR tool compared with the GreenHR free trial</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-4 py-4 text-left font-semibold text-ink sm:px-6">What you need</th>
                  <th scope="col" className="w-24 px-2 py-4 text-center text-xs font-semibold text-ink-soft sm:w-40">Typical free HR tool</th>
                  <th scope="col" className="w-24 bg-brand-soft px-2 py-4 text-center text-xs font-semibold text-brand sm:w-40">GreenHR {TRIAL_DAYS}-day trial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPARE.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="px-4 py-3.5 text-left font-normal text-ink sm:px-6">{row.label}</th>
                    <td className="px-2 py-3.5 text-center"><Mark value={row.basic} /></td>
                    <td className="bg-brand-soft/50 px-2 py-3.5 text-center"><Mark value={row.greenhr} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* See it */}
      <section className="cv-auto py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div className="min-w-0"><Demo name="face" /></div>
          <div>
            <p className="eyebrow">See it before you start</p>
            <h2 className="h2 mt-2">Attendance that checks the face and the place</h2>
            <p className="mt-4 text-ink-soft">Employees punch in with a selfie inside the office geo-fence. Attendance and leave flow straight into payroll, so month-end is one click.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {['AI face verification on every punch', 'Geo-fencing for offices, sites and field staff', 'Leave balance auto-credits every month', 'Provisional payroll before the final run'].map((point) => (
                <li key={point} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-brand-soft p-0.5 text-brand" aria-hidden /><span className="text-ink">{point}</span></li>
              ))}
            </ul>
            <a href={TRIAL_URL} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-1 font-semibold text-brand hover:gap-2" data-track="trial_click">Try it free for {TRIAL_DAYS} days <ArrowRight className="h-4 w-4 transition-all" aria-hidden /></a>
          </div>
        </div>
      </section>

      {/* Start: company registration (sends login ID + password by email) */}
      <section id="start" className="relative isolate scroll-mt-20 overflow-hidden bg-linear-to-b from-brand-soft via-white to-white py-20">
        <div aria-hidden className="absolute top-10 left-1/2 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Start in 2 minutes</p>
            <h2 className="h2 mt-2">Get your {TRIAL_DAYS}-day free GreenHR trial</h2>
            <p className="mt-4 text-ink-soft">Register your company once. Your login ID and password arrive by email, and the {TRIAL_DAYS} days start with every module switched on.</p>
          </div>
          <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              { icon: <Building2 className="h-5 w-5" aria-hidden />, title: 'Register your company', text: 'Company name, contact person and a few basic details.' },
              { icon: <MailCheck className="h-5 w-5" aria-hidden />, title: 'Get your login by email', text: 'Your login ID and password are sent to the email you register with.' },
              { icon: <LogIn className="h-5 w-5" aria-hidden />, title: 'Log in and start', text: `Sign in to the HR panel, add employees and try every module for ${TRIAL_DAYS} days.` },
            ].map((step, index) => (
              <li key={step.title} className="relative rounded-2xl border border-line bg-white p-6 shadow-sm">
                <span aria-hidden className="absolute top-5 right-6 text-4xl font-bold text-brand/10">0{index + 1}</span>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white">{step.icon}</span>
                <h3 className="mt-5 font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col items-center gap-4">
            <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-accent px-8 py-4 text-base shadow-lg shadow-accent/30 hover:bg-accent/90" data-track="trial_click">
              Register &amp; start {TRIAL_DAYS}-day free trial<ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </a>
            <p className="text-sm text-ink-soft">
              Already registered? <a href={LOGINS[1].href} rel="nofollow" className="font-semibold text-brand" data-track="login_hr_click">Company login</a>
              {' · '}Questions? Call <a href={BRAND.phoneHref} className="font-semibold text-brand" data-track="call_click">{BRAND.phone}</a>
            </p>
            <p className="flex items-center gap-2 text-xs text-ink-soft"><BadgeCheck className="h-4 w-4 text-brand" aria-hidden />Empanelled with {BRAND.empanelment.join(' & ')}</p>
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="Free HRMS software: common questions" /></div>
    </>
  );
}
