import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ClipboardCheck, MessageSquareQuote, TriangleAlert } from 'lucide-react';
import { JumpLinks } from '@/components/article/JumpLinks';
import { ReadingProgress } from '@/components/article/ReadingProgress';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import type { Faq } from '@/lib/featureTypes';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

// Buyer's guide for "best HRMS software India" style searches. Vendor-neutral: no claims about other products.
const PATH = '/how-to-choose-hrms-software';
const UPDATED = '2026-12-09';
const DESCRIPTION = 'How to choose HRMS software in India: a 10-point checklist, the questions to ask every vendor in the demo, red flags, and how to run a trial that tells you something.';

export const metadata: Metadata = {
  title: { absolute: 'How to Choose HRMS Software in India: Checklist & Questions | GreenHR' },
  description: DESCRIPTION,
  keywords: ['how to choose HRMS software', 'best HRMS software India', 'HRMS buying guide', 'HRMS checklist', 'questions to ask HRMS vendor', 'HRMS selection criteria'],
  alternates: { canonical: PATH },
  openGraph: og('How to choose HRMS software in India', DESCRIPTION, PATH),
};

const CHECKLIST: [string, string][] = [
  ['Indian payroll, not a translated one', 'PF, ESI, professional tax for each state you operate in, TDS under both regimes, LWF where it applies, and the 50% wage rule of the labour codes. Ask to see a payslip and a PF file from the system, not a slide.'],
  ['Attendance you can trust', 'Face verification or geo-fencing for people outside the office, biometric device support for the shop floor, shifts and night shifts. Attendance errors become payroll errors.'],
  ['Leave rules that match your policy', 'Your own leave types, carry-forward limits, encashment, monthly credit and sandwich rules, set up without a support ticket for every change.'],
  ['Registers and returns', 'Statutory registers, PF and ESI challans and returns produced from the same data, ready for an inspection.'],
  ['An app employees will actually open', 'Payslips, leave, attendance and tax declarations on the phone, in a language your staff reads. Fewer questions reach HR.'],
  ['Manager workflows', 'Approvals for leave, attendance corrections and expenses that managers can do in a minute on their phone.'],
  ['Performance and onboarding, if you need them', 'Offer letters, joining forms and KPI reviews in the same system, so the employee record is created once.'],
  ['Data you can take out', 'Exports of employees, salaries and attendance at any time, in Excel. You should never be locked in.'],
  ['Security and access', 'Role-based access, an audit trail of who changed salary data, and where the data is stored.'],
  ['Setup and support in your language', 'Who moves your data, how long go-live takes, and whether support speaks your team’s language on the phone.'],
];

const QUESTIONS = [
  'Show me payroll for an employee who joined mid-month, took two days of unpaid leave and worked overtime.',
  'How do you handle professional tax for employees in three different states in one payroll?',
  'Where does the 50% wage rule of the labour codes come into your salary structures?',
  'What happens when an employee punches in outside the office location?',
  'Can I change a leave rule myself, today, without calling you?',
  'Give me the full employee and salary data as Excel. How long does that take?',
  'Who will set up our account, and how many days until the first payroll?',
];

const FLAGS = [
  'Prices that only make sense after a three-year lock-in.',
  'Payroll demo done on sample data that you cannot change during the call.',
  '“That is on our roadmap” for PF, ESI or professional tax.',
  'No way to export your own data without raising a request.',
  'A trial with every setting already filled in, so you never see the setup work.',
];

const FAQS: Faq[] = [
  { q: 'What is the best HRMS software in India?', a: 'There is no single best one; there is the one that fits your workforce. A 40-person office, a 900-person factory and a field sales team need different things. Use the checklist above, shortlist three, and run the same real-life payroll case in each trial.' },
  { q: 'How much should HRMS software cost?', a: 'Most Indian HRMS products charge per employee per month, with prices depending on the modules. Compare the total for your headcount over a year, including setup, devices and the modules you will really use.' },
  { q: 'How long does it take to switch HRMS?', a: 'For a small or mid-sized company, a few weeks is common: employee data, salary structures, leave balances and one parallel payroll run to compare with the old system.' },
  { q: 'Should I choose separate payroll and attendance software?', a: 'One system is usually better. When attendance, leave and payroll live in different tools, someone moves data between them every month, and that is where errors start.' },
];

export default function ChooseHrmsPage() {
  const articleLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: 'How to choose HRMS software in India', description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`, dateModified: UPDATED, inLanguage: 'en-IN', author: { '@id': `${SITE_URL}/#organization` }, publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[articleLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'How to choose HRMS software', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'How to choose HRMS software' }]}
        eyebrow={{ icon: <ClipboardCheck className="h-3.5 w-3.5" aria-hidden />, text: 'Buyer’s guide · vendor-neutral' }}
        title="How to choose HRMS software in India"
        subtitle="Every vendor’s demo looks good. This guide helps you see past it: what to check, what to ask in the demo, the warning signs, and how to run a trial that tells you something."
        points={['10-point checklist', 'Questions for the demo', 'Red flags to watch']} />

      <ReadingProgress />
      <JumpLinks items={[{ id: 'checklist', label: '10-point checklist' }, { id: 'demo-questions', label: 'Demo questions & red flags' }, { id: 'faq', label: 'Questions' }]} />
      <section id="checklist" className="scroll-mt-24 py-16">
        <div className="wrap">
          <h2 className="h2">The 10-point checklist</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {CHECKLIST.map(([title, text], index) => (
              <li key={title} className="reveal flex gap-4 rounded-2xl border border-line bg-white p-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">{index + 1}</span>
                <div><h3 className="font-semibold text-ink">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="demo-questions" className="cv-auto scroll-mt-24 bg-canvas py-16">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-7">
            <p className="flex items-center gap-2 font-semibold text-ink"><MessageSquareQuote className="h-5 w-5 text-brand" aria-hidden />Ask these in every demo</p>
            <ul className="mt-5 space-y-3 text-sm">
              {QUESTIONS.map((question) => <li key={question} className="rounded-xl bg-canvas px-4 py-3 text-ink">“{question}”</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-7">
            <p className="flex items-center gap-2 font-semibold text-ink"><TriangleAlert className="h-5 w-5 text-amber-600" aria-hidden />Red flags</p>
            <ul className="mt-5 space-y-3 text-sm text-ink">
              {FLAGS.map((flag) => <li key={flag} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />{flag}</li>)}
            </ul>
            <h3 className="mt-8 font-semibold text-ink">Running a trial that tells you something</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">Load 10 real employees with their real salary structures. Mark a week of attendance, approve some leave, run a provisional payroll and compare it with last month’s sheet line by line. If the numbers match and your HR person could do it alone, you have your answer.</p>
          </div>
        </div>
      </section>

      <section className="cv-auto py-16">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">Put GreenHR through the same test</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Run your real payroll case in a {TRIAL_DAYS}-day trial</h2>
              <p className="mt-3 text-white/75">Every module is on during the trial. Use the questions above in the demo, or register and try it yourself.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-white px-5 py-3 text-navy hover:bg-teal-50" data-track="trial_click">Start free trial</a>
              <Link href="/contact" className="btn-outline-light px-5 py-3" data-track="demo_click">Book a demo<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList id="faq" faqs={FAQS} title="Choosing HRMS software: questions" /></div>
      <LinkGrid title="Useful next reads" links={[
        { href: '/features', label: 'GreenHR features', text: 'Every module, in one system.' },
        { href: '/free-hrms-software', label: 'Free HRMS software', text: `Every module free for ${TRIAL_DAYS} days.` },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
        { href: '/hrms-for', label: 'HRMS by industry', text: 'Factories, hospitals, retail and more.' },
        { href: '/income-tax-calculator', label: 'Income tax calculator', text: 'Old vs new regime and monthly TDS.' },
        { href: '/contact', label: 'Book a demo', text: 'Ask us the questions above.' },
      ]} />
    </>
  );
}
