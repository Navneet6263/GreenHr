import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Languages, Scale } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import { IncomeTaxCalculator } from '@/components/tools/TaxCalculators';
import type { Faq } from '@/lib/featureTypes';
import { inr, OLD_REGIME, RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

const PATH = '/income-tax-calculator';
const FY = `FY ${RULES.financialYear}`;
const DESCRIPTION = `Income tax calculator for salaried employees, ${FY}: compare old and new regime side by side and see the monthly TDS on salary, with the slab-wise working.`;

export const metadata: Metadata = {
  title: { absolute: `Income Tax Calculator ${FY}: Old vs New Regime & TDS | GreenHR` },
  description: DESCRIPTION,
  keywords: ['income tax calculator', 'TDS on salary calculator', 'old vs new tax regime calculator', `income tax calculator ${RULES.financialYear}`, 'salary tax calculator India', 'monthly TDS calculator'],
  alternates: { canonical: PATH, languages: { 'en-IN': PATH, 'hi-IN': '/hi/income-tax-calculator', 'x-default': PATH } },
  openGraph: og(`Income tax calculator ${FY}: old vs new regime`, DESCRIPTION, PATH),
};

const NEW_SLABS = RULES.slabs.map(([upper, rate], index) => {
  const from = index ? RULES.slabs[index - 1][0] : 0;
  return [upper === Infinity ? `Above ${inr(from)}` : `${inr(from)} – ${inr(upper)}`, `${Math.round(rate * 100)}%`];
});
const OLD_SLABS = OLD_REGIME.slabs.below60.map(([upper, rate], index) => {
  const from = index ? OLD_REGIME.slabs.below60[index - 1][0] : 0;
  return [upper === Infinity ? `Above ${inr(from)}` : `${inr(from)} – ${inr(upper)}`, `${Math.round(rate * 100)}%`];
});

const FAQS: Faq[] = [
  { q: 'Which tax regime is better for me?', a: 'The new regime has lower rates and nil tax up to ₹12 lakh of taxable income, but almost no deductions. The old regime is better only if your deductions are large: HRA on high rent, a home loan, the full 80C and 80D, NPS. Enter your figures above and the calculator shows which one costs less.' },
  { q: 'How is TDS on salary calculated?', a: 'Your employer estimates your tax for the whole year under the regime you choose, then deducts roughly one twelfth every month. If your salary or declarations change during the year, the remaining months are adjusted, so the monthly figure can move.' },
  { q: 'Is salary up to ₹12 lakh tax-free?', a: `Under the new regime, taxable income up to ₹12 lakh has nil tax because of the 87A rebate. With the ₹${RULES.standardDeduction.toLocaleString('en-IN')} standard deduction, that means a salary of up to ₹12.75 lakh pays no tax, if you have no other income.` },
  { q: 'Can I switch between old and new regime?', a: 'Salaried employees can choose a regime every year. Tell your employer at the start of the year so TDS is right, and you can still pick the other regime when you file your return.' },
  { q: 'Is professional tax deductible?', a: 'Only under the old regime, up to ₹2,500 a year. The new regime does not allow it.' },
];

const SOURCES = [
  { label: 'Income Tax Department: tax slabs and rebate for salaried individuals', href: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1' },
  { label: 'Income Tax Department: senior and super senior citizens', href: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-2' },
  { label: 'Income Tax India: deductions allowable to taxpayers', href: 'https://wm.incometaxindia.gov.in/w/deductions-allowable-to-tax-payer' },
];

export default function IncomeTaxPage() {
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Income tax calculator', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, inLanguage: 'en-IN',
    applicationCategory: 'FinanceApplication', operatingSystem: 'Any', isAccessibleForFree: true, dateModified: RULES.checkedOn, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[appLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free tools', path: '/tools' }, { name: 'Income tax calculator', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'Free tools', href: '/tools' }, { label: 'Income tax calculator' }]}
        eyebrow={{ icon: <Scale className="h-3.5 w-3.5" aria-hidden />, text: `Free · ${FY} rules · old vs new` }}
        title={`Income tax calculator ${FY}: old vs new regime`}
        subtitle="Enter your yearly salary and the deductions you actually have. See the tax and monthly TDS under both regimes, which one costs less, and the slab-by-slab working."
        points={['Both regimes side by side', 'Monthly TDS on salary', 'Deduction limits applied']}
        actions={<Link href="/hi/income-tax-calculator" hrefLang="hi-IN" lang="hi" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-soft hover:border-brand hover:text-brand"><Languages className="h-3.5 w-3.5" aria-hidden />हिंदी में पढ़ें</Link>} />

      <section className="py-12"><div className="wrap"><IncomeTaxCalculator /></div></section>

      <section className="cv-auto bg-canvas py-16">
        <div className="wrap">
          <h2 className="h2">Tax slabs for {FY}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {([['New regime (default)', NEW_SLABS, `Standard deduction ₹${RULES.standardDeduction.toLocaleString('en-IN')}. Nil tax up to ₹12 lakh taxable income (87A).`],
              ['Old regime (below 60)', OLD_SLABS, `Standard deduction ₹${OLD_REGIME.standardDeduction.toLocaleString('en-IN')}. Nil tax up to ₹5 lakh taxable income (87A). Higher exemption for 60+.`]] as [string, string[][], string][]).map(([title, rows, note]) => (
              <div key={title} className="overflow-hidden rounded-2xl border border-line bg-white">
                <p className="border-b border-line px-5 py-3 font-semibold text-ink">{title}</p>
                <table className="w-full text-sm"><tbody className="divide-y divide-line">
                  {rows.map(([band, rate]) => <tr key={band}><td className="px-5 py-2.5 text-ink-soft">{band}</td><td className="px-5 py-2.5 text-right font-medium">{rate}</td></tr>)}
                </tbody></table>
                <p className="border-t border-line px-5 py-3 text-xs text-ink-soft">{note} 4% cess on top; surcharge above ₹50 lakh.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cv-auto py-16">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">For HR and payroll teams</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">TDS for every employee, worked out in each payroll run</h2>
              <p className="mt-3 text-white/75">GreenHR takes each employee’s regime and declarations, works out TDS month by month and shows it on the payslip.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-white px-5 py-3 text-navy hover:bg-teal-50" data-track="trial_click">Try free for {TRIAL_DAYS} days</a>
              <Link href="/features/payroll-software" className="btn-outline-light px-5 py-3">See payroll software<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="Income tax calculator: questions" /></div>
      <section className="cv-auto py-10">
        <div className="wrap">
          <h2 className="text-lg font-semibold text-ink">Sources</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SOURCES.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a></li>)}
          </ul>
        </div>
      </section>
      <LinkGrid title="More free payroll tools" links={[
        { href: '/hra-calculator', label: 'HRA calculator', text: 'Exempt HRA under the 2026 rules.' },
        { href: '/salary-calculator', label: 'Salary calculator', text: 'CTC to monthly in-hand pay.' },
        { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'A payslip in two minutes.' },
        { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
        { href: '/professional-tax', label: 'Professional tax by state', text: 'Slabs for every state.' },
        { href: '/gratuity-calculator', label: 'Gratuity calculator', text: 'Amount and eligibility.' },
      ]} />
    </>
  );
}
