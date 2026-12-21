import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, FileText, Receipt, Wallet } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import { SalarySlip } from '@/components/tools/SalarySlip';
import type { Faq } from '@/lib/featureTypes';
import { RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

const PATH = '/salary-slip-generator';
const DESCRIPTION = 'Free salary slip generator for India: fill in earnings and deductions, see the payslip update live, then print or save it as a PDF. No sign-up.';

export const metadata: Metadata = {
  title: { absolute: 'Salary Slip Generator: Free Payslip Format & PDF | GreenHR' },
  description: DESCRIPTION,
  keywords: ['salary slip generator', 'salary slip format', 'payslip generator', 'payslip format India', 'salary slip format in word', 'salary slip pdf', 'pay slip format'],
  alternates: { canonical: PATH },
  openGraph: og('Free salary slip generator', DESCRIPTION, PATH),
};

const PARTS = [
  { icon: <Building2 className="h-5 w-5" aria-hidden />, title: 'Who pays whom', text: 'Company name and address, employee name, ID, designation and department. PAN, UAN and the last digits of the bank account help when the slip is used for a loan.' },
  { icon: <Wallet className="h-5 w-5" aria-hidden />, title: 'What was earned', text: 'Basic, HRA, special and other allowances for the month, and the number of paid days. Gross earnings is the total of these.' },
  { icon: <Receipt className="h-5 w-5" aria-hidden />, title: 'What was taken out', text: 'PF, ESI, professional tax, income tax (TDS), loss of pay and any advance. Net pay is gross earnings minus these deductions.' },
];

const COMPONENTS: [string, string][] = [
  ['Basic', 'The fixed core of the salary. PF and gratuity are worked out on it. Under the new labour codes, basic and DA together should be at least half of total pay.'],
  ['HRA', 'House rent allowance. Partly tax-free only under the old tax regime, and only if the employee pays rent.'],
  ['Special allowance', 'The balancing figure that tops the salary up to the agreed CTC. Fully taxable.'],
  ['Provident Fund (PF)', `Employee share of ${RULES.pfRate * 100}% of basic. Many employers cap it at basic of ₹${RULES.pfWageCeiling.toLocaleString('en-IN')} a month.`],
  ['ESI', `${RULES.esiEmployeeRate * 100}% of gross, deducted only when monthly gross is ₹${RULES.esiCeiling.toLocaleString('en-IN')} or less.`],
  ['Professional tax', 'A state tax, at most ₹2,500 a year. Some states do not charge it at all.'],
  ['Income tax (TDS)', 'The month’s share of the employee’s expected yearly income tax.'],
  ['Loss of pay (LOP)', 'Pay for unpaid days: monthly gross divided by days in the month, times the unpaid days.'],
];

const FAQS: Faq[] = [
  { q: 'How do I make a salary slip?', a: 'Type the company and employee details, the earnings and the deductions for the month in the form above. The payslip on the right updates as you type. Click "Print / Save as PDF" and choose "Save as PDF" in the print window.' },
  { q: 'Is this a real salary slip?', a: 'No. It is a sample format and calculator to help HR teams lay out a payslip. Salary structures differ from company to company, and only the slip issued by the employer from its payroll counts as the official record.' },
  { q: 'Is this salary slip format accepted by banks?', a: 'The layout has everything a bank usually looks for: employer, employee, month, earnings, deductions and net pay in figures and words. Some banks also want the slip on company letterhead with a signature and seal, so print it that way if they ask.' },
  { q: 'Do you save the salary details I type?', a: 'No. The generator runs entirely in your browser. Nothing is sent to GreenHR or stored anywhere, and closing the page clears it.' },
  { q: 'Do I have to give employees a salary slip?', a: 'Give one every month. Employees need payslips for loans, visas, rent agreements and income tax returns, and wage rules for many establishments require wage slips. Check the rules that apply to your state and sector; an electronic payslip is fine for most purposes.' },
  { q: 'How is loss of pay calculated?', a: 'This generator divides the monthly gross by the number of days in the month and multiplies by the unpaid days. Some companies use 26 or 30 days instead; if yours does, enter the LOP amount as a deduction row and leave LOP days at zero.' },
  { q: 'Can I make payslips for all employees at once?', a: `Not with this page. It is for one slip at a time. GreenHR creates payslips for every employee after payroll and shares them on the employee app; you can try it free for ${TRIAL_DAYS} days.` },
];

export default function SalarySlipPage() {
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Salary slip generator', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, inLanguage: 'en-IN',
    applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, dateModified: RULES.checkedOn, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[appLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free tools', path: '/tools' }, { name: 'Salary slip generator', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'Free tools', href: '/tools' }, { label: 'Salary slip generator' }]}
        eyebrow={{ icon: <FileText className="h-3.5 w-3.5" aria-hidden />, text: 'Free · no sign-up · prints to PDF' }}
        title="Salary slip generator: a clean payslip in two minutes"
        subtitle="Fill in the month’s earnings and deductions, check the payslip as it builds, and print it or save it as a PDF. Loss of pay and net pay in words are worked out for you."
        points={['Indian payslip format', 'PF and ESI in one click', 'Net pay in words']} />

      <section className="py-12"><div className="wrap"><SalarySlip /></div></section>

      <section className="cv-auto bg-canvas py-16">
        <div className="wrap">
          <h2 className="h2 max-w-2xl">What a salary slip has to show</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PARTS.map((part) => (
              <div key={part.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">{part.icon}</span>
                <h3 className="mt-4 font-semibold text-ink">{part.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{part.text}</p>
              </div>
            ))}
          </div>

          <h2 className="h2 mt-16 max-w-2xl">Salary slip format: the usual lines, explained</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas text-xs tracking-wider text-ink-soft uppercase"><tr><th scope="col" className="w-48 px-5 py-3 font-semibold">Line</th><th scope="col" className="px-5 py-3 font-semibold">What it means</th></tr></thead>
              <tbody className="divide-y divide-line">
                {COMPONENTS.map(([name, text]) => <tr key={name}><th scope="row" className="px-5 py-3 align-top font-semibold text-ink">{name}</th><td className="px-5 py-3 text-ink-soft">{text}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-soft">Rates as of {RULES.checkedOn}. Check the latest PF, ESI and professional tax rules before running payroll.</p>
        </div>
      </section>

      <section className="cv-auto py-16">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">Making slips for the whole team?</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Run payroll once. Every payslip is ready.</h2>
              <p className="mt-3 text-white/75">GreenHR works out attendance, leave, PF, ESI, PT and TDS for every employee, makes the payslips and puts them on each employee’s phone.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-white px-5 py-3 text-navy hover:bg-teal-50" data-track="trial_click">Try free for {TRIAL_DAYS} days</a>
              <Link href="/features/payroll-software" className="btn-outline-light px-5 py-3">See payroll software<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="Salary slip generator: questions" /></div>
      <LinkGrid title="More free payroll tools" links={[
        { href: '/salary-calculator', label: 'Salary calculator', text: 'CTC to in-hand salary under the new tax regime.' },
        { href: '/offer-letter-format', label: 'Offer letter format', text: 'Fill in and print an offer letter.' },
        { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
        { href: '/esi-calculator', label: 'ESI calculator', text: 'ESIC eligibility and contribution.' },
        { href: '/professional-tax', label: 'Professional tax by state', text: 'Slabs for every state.' },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
      ]} />
    </>
  );
}
