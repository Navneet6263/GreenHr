import type { Metadata } from 'next';
import { CalendarClock, ExternalLink } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import { LeaveEncashmentCalculator } from '@/components/tools/LeaveEncashmentCalculator';
import type { Faq } from '@/lib/featureTypes';
import { RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

const PATH = '/leave-encashment-calculator';
const DESCRIPTION = 'Leave encashment calculator: the amount for unused earned leave, and how much is tax-free on retirement or resignation under the ₹25 lakh limit for non-government employees.';

export const metadata: Metadata = {
  title: { absolute: 'Leave Encashment Calculator: Amount & Tax Exemption | GreenHR' },
  description: DESCRIPTION,
  keywords: ['leave encashment calculator', 'leave encashment tax exemption', 'leave encashment formula', 'leave encashment on resignation', 'leave encashment 25 lakh'],
  alternates: { canonical: PATH },
  openGraph: og('Leave encashment calculator', DESCRIPTION, PATH),
};

const FAQS: Faq[] = [
  { q: 'How is leave encashment calculated?', a: 'Most companies pay last drawn basic + DA ÷ 30 (some use 26) × the unused earned leave days. Check your leave policy for the divisor and the maximum days it allows you to encash.' },
  { q: 'How much leave encashment is tax-free?', a: 'For non-government employees, on retirement or resignation, the tax-free part is the lowest of: the amount received, unused leave (counted at most 30 days for each completed year) × average monthly salary, 10 months’ average salary, and ₹25 lakh minus any amount exempted earlier in your career.' },
  { q: 'What is “average salary” here?', a: 'The average basic + DA (where DA counts for retirement benefits) and any turnover-based commission, over the 10 months before you leave.' },
  { q: 'Is leave encashed during service taxable?', a: 'Yes. Encashing leave while you are still employed is taxed fully as salary. The exemption applies only when leave is encashed on retirement or resignation.' },
  { q: 'Is the ₹25 lakh limit per job?', a: 'No. It is a lifetime limit across all employers, which is why the calculator asks for any exemption you claimed earlier.' },
];

const SOURCES = [
  { label: 'PIB: Increased limit for tax exemption on leave encashment for non-government employees notified', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1927265' },
  { label: 'Income Tax India: Employees, benefits allowable', href: 'https://wm.incometaxindia.gov.in/w/employees-benefits-allowable' },
];

export default function LeaveEncashmentPage() {
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Leave encashment calculator', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, inLanguage: 'en-IN',
    applicationCategory: 'FinanceApplication', operatingSystem: 'Any', isAccessibleForFree: true, dateModified: RULES.checkedOn, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[appLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free tools', path: '/tools' }, { name: 'Leave encashment calculator', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'Free tools', href: '/tools' }, { label: 'Leave encashment calculator' }]}
        eyebrow={{ icon: <CalendarClock className="h-3.5 w-3.5" aria-hidden />, text: 'Free · ₹25 lakh limit applied' }}
        title="Leave encashment calculator: amount and tax exemption"
        subtitle="Work out what your unused earned leave is worth, and how much of it is tax-free when you retire or resign. The calculator shows all four limits and which one applies."
        points={['30 or 26-day divisor', 'All four tax limits shown', 'Earlier exemptions counted']} />

      <section className="py-12"><div className="wrap">
        <LeaveEncashmentCalculator />
        <p className="mt-3 text-xs text-ink-soft">Estimate only. Leave policies differ by company; the exemption shown is for non-government employees on retirement or resignation. Rules checked on {RULES.checkedOn}.</p>
      </div></section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="Leave encashment: questions" /></div>
      <section className="cv-auto py-10">
        <div className="wrap">
          <h2 className="text-lg font-semibold text-ink">Sources</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SOURCES.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a></li>)}
          </ul>
        </div>
      </section>
      <LinkGrid title="More free payroll tools" links={[
        { href: '/gratuity-calculator', label: 'Gratuity calculator', text: 'Amount and the 1-year rule.' },
        { href: '/income-tax-calculator', label: 'Income tax calculator', text: 'Old vs new regime and monthly TDS.' },
        { href: '/salary-calculator', label: 'Salary calculator', text: 'CTC to monthly in-hand pay.' },
        { href: '/features/leave-management-system', label: 'Leave management', text: 'Balances, carry-forward and encashment rules.' },
        { href: '/hr-glossary', label: 'HR glossary', text: 'HR and payroll terms in plain words.' },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
      ]} />
    </>
  );
}
