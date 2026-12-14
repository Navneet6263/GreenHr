import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarClock, Calculator, FileSignature, FileText, HeartPulse, Home, Landmark, PiggyBank, Receipt, Scale, Sparkles, Wallet } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { FactTiles, IconCards, PageHero } from '@/components/PageHero';
import { CtaBand, FaqList, LinkGrid } from '@/components/Sections';
import { esi, gratuity, inr, pfSplit, RULES, salaryBreakup } from '@/lib/calc';
import { og } from '@/lib/meta';
import { PT_STATES } from '@/lib/professionalTax';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { HINDI_EXTRA_TOOLS, HINDI_TOOLS } from '@/lib/tools';

const FY = `FY ${RULES.financialYear}`;
const DESCRIPTION = `Free HR and payroll calculators for India, updated for ${FY}: CTC to in-hand salary, PF (EPF/EPS), gratuity, ESI and professional tax for every state.`;

export const metadata: Metadata = {
  title: { absolute: `Free HR & Payroll Calculators India (${FY}) | GreenHR` },
  description: DESCRIPTION,
  keywords: ['payroll calculators India', 'HR calculators', 'payroll calculator India', 'salary calculator', 'PF calculator', 'gratuity calculator', 'ESI calculator', 'professional tax calculator'],
  alternates: { canonical: '/tools' },
  openGraph: og('Free HR & Payroll Calculators | GreenHR', DESCRIPTION, '/tools'),
};

const n = (value: number) => value.toLocaleString('en-IN');
const levying = PT_STATES.filter((state) => state.levies).length;

const TOOL_CARDS = [
  { href: '/salary-calculator', icon: <Wallet className="h-5 w-5" />, title: 'Salary calculator', tag: 'Most used', text: 'CTC to monthly take-home under the new tax regime.', bullets: ['Employer and employee PF split', `Income tax with ₹${n(RULES.standardDeduction)} standard deduction`, 'Labour-code 50% wage rule applied'] },
  { href: '/pf-calculator', icon: <PiggyBank className="h-5 w-5" />, title: 'PF calculator', text: 'Monthly EPF and EPS contribution on basic + DA.', bullets: ['12% employee and 12% employer', `EPS 8.33% on wages up to ₹${n(RULES.pfWageCeiling)}`, 'Ceiling vs full-basic comparison'] },
  { href: '/gratuity-calculator', icon: <Landmark className="h-5 w-5" />, title: 'Gratuity calculator', text: 'Gratuity amount and eligibility on leaving.', bullets: ['15 × years ÷ 26 formula', `Fixed-term staff after ${RULES.gratuityYearsFixedTerm} year`, `Capped at ₹${RULES.gratuityCap / 100_000} lakh`] },
  { href: '/esi-calculator', icon: <HeartPulse className="h-5 w-5" />, title: 'ESI calculator', text: 'ESIC eligibility and monthly contribution.', bullets: [`Covered up to ₹${n(RULES.esiCeiling)} gross`, '0.75% employee, 3.25% employer', `Exemption up to ₹${RULES.esiExemptDailyWage}/day`] },
  { href: '/professional-tax', icon: <Receipt className="h-5 w-5" />, title: 'Professional tax by state', text: 'Slabs and a PT calculator for every state and UT.', bullets: [`${levying} states and UTs that levy PT`, 'Special months like February ₹300', 'States with no PT listed too'] },
  { href: '/income-tax-calculator', icon: <Scale className="h-5 w-5" />, title: 'Income tax calculator', tag: 'New', text: 'Old vs new regime, side by side, with monthly TDS.', bullets: ['80C, 80D, HRA, home loan', 'Lower regime highlighted', 'Slab-wise working'] },
  { href: '/hra-calculator', icon: <Home className="h-5 w-5" />, title: 'HRA calculator', tag: 'New', text: 'How much of your HRA is tax-free.', bullets: ['New 8-city 50% rule', 'Shows which limit applies', 'Old regime only'] },
  { href: '/leave-encashment-calculator', icon: <CalendarClock className="h-5 w-5" />, title: 'Leave encashment calculator', tag: 'New', text: 'What unused leave is worth, and how much is tax-free.', bullets: ['30 or 26-day divisor', '₹25 lakh lifetime limit', 'All four limits shown'] },
  { href: '/salary-slip-generator', icon: <FileText className="h-5 w-5" />, title: 'Salary slip generator', tag: 'New', text: 'Fill in a month’s pay and print a clean payslip.', bullets: ['Loss of pay worked out', 'Net pay in words', 'Print or save as PDF'] },
  { href: '/offer-letter-format', icon: <FileSignature className="h-5 w-5" />, title: 'Offer letter format', tag: 'New', text: 'An offer letter that fills itself in as you type.', bullets: ['CTC in figures and words', 'Probation and notice terms', 'Print on your letterhead'] },
];

const RULE_ROWS = [
  ['Income tax (new regime)', `Slabs from ₹4 lakh, ₹${n(RULES.standardDeduction)} standard deduction, nil tax up to ₹12 lakh taxable (87A)`],
  ['Provident fund', `12% + 12% on basic + DA; EPS 8.33% on wages up to ₹${n(RULES.pfWageCeiling)}`],
  ['ESI', `Gross up to ₹${n(RULES.esiCeiling)} (₹${n(RULES.esiCeilingDisabled)} with disability); 0.75% + 3.25%`],
  ['Gratuity', `Wage × 15 × years ÷ 26; ${RULES.gratuityYearsPermanent} years (permanent), ${RULES.gratuityYearsFixedTerm} year (fixed-term); cap ₹${RULES.gratuityCap / 100_000} lakh`],
  ['Labour codes', 'PF and gratuity wages can’t be under 50% of total pay'],
  ['Professional tax', `State slabs for ${levying} states/UTs; ₹2,500 a year maximum`],
];

const FAQS = [
  { q: 'Are these calculators free?', a: 'Yes. Every calculator is free to use with no sign-up.' },
  { q: 'Is my salary data saved anywhere?', a: 'No. The calculations run in your browser; nothing you type is sent to or stored by GreenHR.' },
  { q: `Are they updated for ${FY}?`, a: `Yes. Tax slabs, PF, ESI, gratuity and professional tax rules were checked on ${RULES.checkedOn}. Results are estimates; company policy can change the final payslip.` },
  { q: 'Do they follow the new labour codes?', a: 'Yes. The salary and PF calculators apply the labour-code rule that wages for PF and gratuity cannot be less than half of total pay.' },
];

/** Live examples worked out from the same rules the calculators use. */
function Preview() {
  const salary = salaryBreakup({ ctc: 1_200_000, basicShare: 0.5, monthlyPt: 200, pfCapped: true });
  const pf = pfSplit(30_000, true);
  const grat = gratuity({ wage: 30_000, years: 5, months: 0, fixedTerm: false });
  const esic = esi({ gross: 18_000, daysWorked: 26, disabled: false });
  const rows = [
    { href: '/salary-calculator', icon: <Wallet className="h-4 w-4" />, label: 'CTC ₹12 lakh', result: `${inr(salary.inHandMonthly)}/month in hand` },
    { href: '/pf-calculator', icon: <PiggyBank className="h-4 w-4" />, label: 'Basic ₹30,000', result: `${inr(pf.employee + pf.employerTotal)} PF/month` },
    { href: '/gratuity-calculator', icon: <Landmark className="h-4 w-4" />, label: '5 years at ₹30,000', result: `${inr(grat.amount)} gratuity` },
    { href: '/esi-calculator', icon: <HeartPulse className="h-4 w-4" />, label: 'Gross ₹18,000', result: `${inr(esic.total)} ESI/month` },
  ];
  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-2xl shadow-navy/10">
      <div className="mb-4 flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink"><Calculator className="h-4 w-4 text-brand" aria-hidden />Worked examples · {FY}</p>
        <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand-dark">Live rules</span>
      </div>
      <ul className="space-y-2">
        {rows.map((row) => (
          <li key={row.href}>
            <Link href={row.href} className="flex items-center gap-3 rounded-2xl border border-line p-3 transition hover:border-brand hover:bg-brand-soft/40">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">{row.icon}</span>
              <span className="min-w-0 flex-1"><span className="block text-xs text-ink-soft">{row.label}</span><span className="block font-semibold text-ink">{row.result}</span></span>
              <span className="text-brand" aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={[faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free HR tools', path: '/tools' }])]} />
      <PageHero crumbs={[{ label: 'Free HR tools' }]} eyebrow={{ icon: <Sparkles className="h-3.5 w-3.5" aria-hidden />, text: `Updated for ${FY}` }}
        title="Free HR and payroll calculators for India"
        subtitle="Work out take-home salary, PF, gratuity, ESI and professional tax in seconds, on the same rules GreenHR payroll runs on. Free, no sign-up, nothing stored."
        points={['New tax regime', 'New labour codes', 'Every state’s PT']} aside={<Preview />}
        footer={<FactTiles items={[{ value: 5, label: 'free calculators' }, { value: levying, label: 'states & UTs with PT slabs' }, { value: '₹0', label: 'cost, no sign-up' }, { value: 'हिंदी', label: 'Hindi versions available' }]} />} />

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-2">Pick a calculator</h2>
          <p className="mb-10 text-ink-soft">Each one explains the formula under the result, so you can check the maths yourself.</p>
          <IconCards items={TOOL_CARDS} />
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">The rules behind the numbers</p>
            <h2 className="h2 mt-2">Built on the latest tax and labour rules</h2>
            <p className="mt-4 text-ink-soft">Checked on {RULES.checkedOn}. When a budget or notification changes a rate, these calculators and GreenHR payroll are updated together.</p>
          </div>
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {RULE_ROWS.map(([label, value]) => (
              <div key={label} className="grid gap-1 p-4 sm:grid-cols-[180px_1fr] sm:gap-4"><dt className="text-sm font-semibold text-ink">{label}</dt><dd className="text-sm text-ink-soft">{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <LinkGrid title="Guides for HR teams" links={[
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers, and what to do about each change.' },
        { href: '/how-to-choose-hrms-software', label: 'How to choose HRMS software', text: 'A 10-point checklist and the questions to ask in every demo.' },
        { href: '/hr-glossary', label: 'HR glossary', text: 'CTC, LOP, UAN, Form 16 and more, in plain words.' },
        { href: '/free-hrms-software', label: 'Free HRMS software', text: 'What you get free, and how to run a useful trial.' },
      ]} />

      <section className="py-20" lang="hi">
        <div className="wrap">
          <h2 className="h2 mb-2">हिंदी में कैलकुलेटर</h2>
          <p className="mb-8 text-ink-soft">वही नियम, वही हिसाब, हिंदी में समझाया गया।</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[...HINDI_TOOLS, ...HINDI_EXTRA_TOOLS].map((tool) => (
              <Link key={tool.slug} href={`/hi/${tool.slug}`} className="rounded-2xl border border-line bg-white p-5 transition hover:border-brand hover:shadow-lg hover:shadow-navy/5">
                <p className="font-semibold text-ink">{tool.name} →</p><p className="mt-1 text-sm text-ink-soft">{tool.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="Free HR calculators: FAQs" /></div>
      <CtaBand title="Stop doing payroll maths by hand" text="GreenHR runs these calculations for every employee, every month, then pays them in one click." />
    </>
  );
}
