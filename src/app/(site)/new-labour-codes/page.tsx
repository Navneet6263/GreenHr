import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, Check, ExternalLink, Scale } from 'lucide-react';
import { JumpLinks } from '@/components/article/JumpLinks';
import { ReadingProgress } from '@/components/article/ReadingProgress';
import { JsonLd } from '@/components/JsonLd';
import { FactTiles, PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import type { Faq } from '@/lib/featureTypes';
import { codeWage, inr, RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

// Plain-language employer guide. Only points confirmed by more than one source (listed at the bottom) are stated as fact.
const PATH = '/new-labour-codes';
const UPDATED = '2026-12-09';
const DESCRIPTION = 'The new labour codes explained for Indian employers: the four codes, the 50% wage rule, appointment letters, exit pay in two working days, gratuity for fixed-term staff and what HR should change.';

export const metadata: Metadata = {
  title: { absolute: 'New Labour Codes: What Changes for Employers and HR | GreenHR' },
  description: DESCRIPTION,
  keywords: ['new labour codes', 'new labour codes 2025', 'labour codes for employers', '50% wage rule', 'new labour code salary structure', 'labour codes HR checklist'],
  alternates: { canonical: PATH },
  openGraph: og('New labour codes: what changes for employers', DESCRIPTION, PATH),
};

const CODES = [
  { name: 'Code on Wages, 2019', text: 'One definition of “wages” for minimum wages, bonus and equal pay, a national floor wage, and rules on when wages must be paid.' },
  { name: 'Industrial Relations Code, 2020', text: 'Standing orders, fixed-term employment, trade unions, strikes and lay-off, retrenchment and closure.' },
  { name: 'Code on Social Security, 2020', text: 'PF, ESI, gratuity, maternity benefit and, for the first time, social security for gig and platform workers.' },
  { name: 'OSH & Working Conditions Code, 2020', text: 'Working hours, overtime, leave, health and safety, and the conditions for women working night shifts.' },
];

const CHANGES = [
  { title: 'Wages must be at least half of total pay', text: 'Basic, DA and retaining allowance together should be 50% or more of total pay. If allowances go above half, the excess counts as wages for PF, gratuity and other benefits.', act: 'Check every salary structure where basic is below half of gross.' },
  { title: 'Appointment letters for every worker', text: 'Every employee is to get an appointment letter stating the job, pay and terms.', act: 'Issue letters to staff who joined without one, including contract and shop-floor staff.' },
  { title: 'Exit wages within two working days', text: 'Wages due to someone who resigns, is removed or retrenched must be paid within two working days. Gratuity follows its own 30-day timeline.', act: 'Tighten the exit checklist so attendance and final wages close fast.' },
  { title: 'Gratuity after one year for fixed-term staff', text: `Fixed-term employees qualify for gratuity after ${RULES.gratuityYearsFixedTerm} year of service, instead of the ${RULES.gratuityYearsPermanent} years that still apply to permanent staff.`, act: 'Provide for gratuity on fixed-term contracts from day one.' },
  { title: 'Overtime at twice the wage rate', text: 'Overtime needs the worker’s consent and is paid at double the normal rate of wages.', act: 'Record consent and make sure overtime hours flow into payroll.' },
  { title: 'Paid leave after 180 days of work', text: 'Workers earn annual leave after 180 days of work in a calendar year, down from 240.', act: 'Update leave accrual rules for new joiners and seasonal staff.' },
  { title: 'Women can work night shifts with consent', text: 'Women may work before 6 am and after 7 pm with their consent, if the employer arranges safety, facilities and transport.', act: 'Put consent, transport and safety arrangements on record.' },
  { title: 'Annual health check-ups', text: 'Employers are to provide free annual health check-ups, most widely reported for workers aged 40 and above.', act: 'Plan a yearly check-up for eligible staff.' },
  { title: 'Gig and platform workers are covered', text: 'Aggregators contribute to a social security fund for gig and platform workers.', act: 'If you use platform workers, check your aggregator obligations.' },
];

const FAQS: Faq[] = [
  { q: 'When did the new labour codes come into force?', a: 'The four labour codes took effect on 21 November 2025, replacing 29 central labour laws. Some provisions are being brought in step by step, and central and state rules are still being notified, so details can change.' },
  { q: 'Will take-home salary fall under the new labour codes?', a: 'It can, for employees whose basic pay is well below half of their total pay. Raising wages to 50% increases PF and gratuity, which can lower monthly in-hand pay while increasing retirement savings. Try the salary calculator to see the effect on a real CTC.' },
  { q: 'What is the 50% wage rule?', a: 'Under the codes, “wages” (mainly basic and DA) should be at least half of total pay. If allowances excluded from wages exceed 50%, the excess is added back to wages when working out PF, gratuity and similar benefits.' },
  { q: 'Do the labour codes apply to small companies?', a: 'Many provisions apply to every establishment, while others start at a headcount threshold. Check the code and the state rules that apply to your sector and size.' },
  { q: 'Is this guide legal advice?', a: 'No. It is a plain-language summary for HR teams, based on the published codes and reliable summaries. For a specific case, read the notified rules for your state or speak to a labour law adviser.' },
];

const SOURCES = [
  { label: 'PIB: Government makes the four labour codes effective (21 Nov 2025)', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463' },
  { label: 'Ministry of Labour & Employment: Compliance handbook for employers under the four labour codes', href: 'https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf' },
  { label: 'Ministry of Labour & Employment: FAQs on the labour codes and central rules', href: 'https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf' },
  { label: 'India Code: The Code on Wages, 2019 (official text)', href: 'https://www.indiacode.nic.in/handle/123456789/15793' },
  { label: 'PIB: Gratuity for fixed-term employees under the Code on Social Security', href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251122702601.pdf' },
];

export default function LabourCodesPage() {
  // Worked example for the 50% rule, using the same function as the salary calculator.
  const basic = 15_000, allowances = 35_000, total = basic + allowances;
  const wages = codeWage(basic, total);
  const articleLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: 'New labour codes: what changes for employers and HR', description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`, dateModified: UPDATED, inLanguage: 'en-IN', author: { '@id': `${SITE_URL}/#organization` }, publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[articleLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'New labour codes', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'New labour codes' }]}
        eyebrow={{ icon: <Scale className="h-3.5 w-3.5" aria-hidden />, text: `Employer guide · updated ${new Date(UPDATED).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` }}
        title="New labour codes: what changes for employers and HR"
        subtitle="Four codes now replace 29 central labour laws. Here is what changed for salary structures, letters, leave, overtime and exits, and what HR should do about each one."
        points={['Plain language', 'Action for each change', 'Sources listed']}
        footer={<FactTiles items={[
          { value: '4', label: 'codes in force' },
          { value: '29', label: 'central laws replaced' },
          { value: '21 Nov 2025', label: 'in force from' },
          { value: '50%', label: 'minimum wage share of pay' },
        ]} />} />

      <ReadingProgress />
      <JumpLinks items={[{ id: 'codes', label: 'The four codes' }, { id: 'changes', label: '9 changes for HR' }, { id: 'example', label: '50% wage example' }, { id: 'faq', label: 'Questions' }, { id: 'sources', label: 'Sources' }]} />
      <section id="codes" className="scroll-mt-24 py-16">
        <div className="wrap">
          <h2 className="h2">The four codes in one minute</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CODES.map((code) => (
              <div key={code.name} className="rounded-2xl border border-line bg-white p-6">
                <p className="flex items-center gap-2 font-semibold text-ink"><BookOpenCheck className="h-5 w-5 text-brand" aria-hidden />{code.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{code.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="changes" className="cv-auto scroll-mt-24 bg-canvas py-16">
        <div className="wrap">
          <h2 className="h2 max-w-2xl">Nine changes HR has to act on</h2>
          <ol className="mt-8 space-y-4">
            {CHANGES.map((change, index) => (
              <li key={change.title} className="reveal grid gap-4 rounded-2xl border border-line bg-white p-6 md:grid-cols-[auto_1fr_1fr]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-ink">{change.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{change.text}</p>
                </div>
                <p className="flex gap-2 rounded-xl bg-brand-soft p-4 text-sm text-brand-dark"><Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /><span><span className="font-semibold">What to do: </span>{change.act}</span></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="example" className="cv-auto scroll-mt-24 py-16">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Worked example</p>
            <h2 className="h2 mt-2">How the 50% wage rule changes PF</h2>
            <p className="mt-4 text-ink-soft">An employee earns {inr(total)} a month: {inr(basic)} basic and {inr(allowances)} in allowances. Basic is only {Math.round((basic / total) * 100)}% of pay, below the 50% floor.</p>
            <p className="mt-3 text-ink-soft">So {inr(wages - basic)} of the allowances is added back, and wages for PF and gratuity become {inr(wages)} instead of {inr(basic)}.</p>
            <Link href="/salary-calculator" className="mt-6 inline-flex items-center gap-1 font-semibold text-brand hover:gap-2">Check a real CTC in the salary calculator<ArrowRight className="h-4 w-4 transition-all" aria-hidden /></Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-sm">
              <thead className="bg-canvas text-left text-xs tracking-wider text-ink-soft uppercase"><tr><th scope="col" className="px-5 py-3 font-semibold">Per month</th><th scope="col" className="px-5 py-3 text-right font-semibold">Before</th><th scope="col" className="px-5 py-3 text-right font-semibold">Under the codes</th></tr></thead>
              <tbody className="divide-y divide-line">
                <tr><th scope="row" className="px-5 py-3 text-left font-normal">Wages for PF / gratuity</th><td className="px-5 py-3 text-right tabular-nums">{inr(basic)}</td><td className="px-5 py-3 text-right font-semibold text-brand tabular-nums">{inr(wages)}</td></tr>
                <tr><th scope="row" className="px-5 py-3 text-left font-normal">Share of total pay</th><td className="px-5 py-3 text-right tabular-nums">{Math.round((basic / total) * 100)}%</td><td className="px-5 py-3 text-right tabular-nums">{Math.round((wages / total) * 100)}%</td></tr>
              </tbody>
            </table>
            <p className="border-t border-line px-5 py-3 text-xs text-ink-soft">PF itself is then 12% of these wages, subject to the PF wage ceiling your company follows.</p>
          </div>
        </div>
      </section>

      <section className="cv-auto py-4">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">Stay compliant without the spreadsheets</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">GreenHR applies the labour-code rules in every payroll run</h2>
              <p className="mt-3 text-white/75">PF, ESI, PT and TDS, the 50% wage check and the Form A–D registers come out of the same payroll run, with no separate tracker.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-white px-5 py-3 text-navy hover:bg-teal-50" data-track="trial_click">Try free for {TRIAL_DAYS} days</a>
              <Link href="/features/statutory-compliance-software" className="btn-outline-light px-5 py-3">See compliance<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList id="faq" faqs={FAQS} title="New labour codes: questions from HR" /></div>

      <section id="sources" className="cv-auto scroll-mt-24 py-12">
        <div className="wrap">
          <h2 className="text-lg font-semibold text-ink">Sources</h2>
          <p className="mt-1 text-sm text-ink-soft">Last checked {UPDATED}. Central and state rules are still being notified; we update this page as they come out.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SOURCES.map((source) => (
              <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a></li>
            ))}
          </ul>
        </div>
      </section>

      <LinkGrid title="Tools for the new rules" links={[
        { href: '/salary-calculator', label: 'Salary calculator', text: 'In-hand pay with the 50% wage rule.' },
        { href: '/gratuity-calculator', label: 'Gratuity calculator', text: 'Including fixed-term employees.' },
        { href: '/offer-letter-format', label: 'Offer letter format', text: 'Fill in and print an offer letter.' },
        { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'A payslip in two minutes.' },
        { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
        { href: '/features/statutory-compliance-software', label: 'Compliance software', text: 'Registers and returns from payroll.' },
      ]} />
    </>
  );
}
