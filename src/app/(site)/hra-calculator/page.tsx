import type { Metadata } from 'next';
import { ExternalLink, Home } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import { HraCalculator } from '@/components/tools/TaxCalculators';
import type { Faq } from '@/lib/featureTypes';
import { HRA_50_CITIES, RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

const PATH = '/hra-calculator';
const DESCRIPTION = 'HRA exemption calculator with the 2026 rules: 50% of salary in Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad, 40% elsewhere. Old regime only.';

export const metadata: Metadata = {
  title: { absolute: 'HRA Calculator 2026: HRA Exemption with the New 8-City Rule | GreenHR' },
  description: DESCRIPTION,
  keywords: ['HRA calculator', 'HRA exemption calculator', 'HRA exemption rules 2026', 'HRA metro cities Bengaluru Hyderabad Pune', 'how to calculate HRA exemption'],
  alternates: { canonical: PATH },
  openGraph: og('HRA calculator with the 2026 rules', DESCRIPTION, PATH),
};

const FAQS: Faq[] = [
  { q: 'How is HRA exemption calculated?', a: 'The exempt part of HRA is the lowest of three amounts: the HRA you actually receive, the rent you pay minus 10% of your basic + DA, and 50% of basic + DA in the eight listed cities (40% elsewhere). The rest of your HRA is taxable.' },
  { q: 'Which cities get 50% HRA exemption now?', a: `From 1 April 2026, under the Income-tax Rules 2026, the 50% limit applies in ${HRA_50_CITIES.join(', ')}. Bengaluru, Hyderabad, Pune and Ahmedabad were added to the earlier four metros.` },
  { q: 'Can I claim HRA in the new tax regime?', a: 'No. HRA exemption is available only if you choose the old regime. In the new regime the full HRA is taxable, which is why people paying high rent sometimes still pick the old regime.' },
  { q: 'Do I need rent receipts?', a: 'Employers usually ask for rent receipts or a rent agreement. Above a yearly rent threshold they also need the landlord’s PAN, and the 2026 rules ask for more detail about the landlord, so keep the agreement and receipts ready.' },
  { q: 'What if I don’t pay rent?', a: 'Then the exempt amount is zero and all of your HRA is taxable, even under the old regime.' },
];

const SOURCES = [
  { label: 'Business Today: draft Income-tax Rules 2026 and HRA', href: 'https://www.businesstoday.in/personal-finance/tax/story/draft-income-tax-rules-2026-whats-changing-in-hra-exemption-for-salaried-employees-515538-2026-02-10' },
  { label: 'Moneylife: HRA exemption extended to 8 cities from 1 April', href: 'https://www.moneylife.in/article/new-income-tax-rules-from-1st-april-hra-exemption-extended-to-8-cities-fewer-forms-but-landlord-disclosure-now-mandatory/79998.html' },
];

export default function HraPage() {
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'HRA calculator', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, inLanguage: 'en-IN',
    applicationCategory: 'FinanceApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[appLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free tools', path: '/tools' }, { name: 'HRA calculator', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'Free tools', href: '/tools' }, { label: 'HRA calculator' }]}
        eyebrow={{ icon: <Home className="h-3.5 w-3.5" aria-hidden />, text: 'Free · updated for the 2026 rules' }}
        title="HRA calculator: how much of your HRA is tax-free"
        subtitle={`Enter your basic + DA, the HRA you get and the rent you pay. The calculator applies the 2026 rule, with 50% of salary in ${HRA_50_CITIES.length} cities, and shows the exempt and taxable HRA.`}
        points={['New 8-city rule', 'Monthly and yearly figures', 'Shows which limit applies']} />

      <section className="py-12"><div className="wrap"><HraCalculator /><p className="mt-3 text-xs text-ink-soft">Estimate only, rules checked on {RULES.checkedOn}. Salary structures differ by company.</p></div></section>

      <section className="cv-auto bg-canvas py-16">
        <div className="wrap max-w-3xl">
          <h2 className="h2">What changed in 2026</h2>
          <p className="mt-4 leading-relaxed text-ink-soft">Until March 2026 only four cities counted for the 50% limit: Mumbai, Delhi, Kolkata and Chennai. The Income-tax Rules 2026, in force from 1 April 2026, add Bengaluru, Hyderabad, Pune and Ahmedabad. If you live in one of these four cities and pay high rent, your exempt HRA can go up by a tenth of your basic pay.</p>
          <h2 className="h2 mt-12">A quick example</h2>
          <p className="mt-4 leading-relaxed text-ink-soft">Basic + DA ₹50,000 a month, HRA ₹25,000, rent ₹30,000, living in Pune. The three limits are ₹25,000 (HRA received), ₹25,000 (rent minus ₹5,000) and ₹25,000 (50% of basic). Exempt HRA is ₹25,000 a month, all of it. Before April 2026, Pune used the 40% limit, so only ₹20,000 was exempt.</p>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="HRA calculator: questions" /></div>
      <section className="cv-auto py-10">
        <div className="wrap">
          <h2 className="text-lg font-semibold text-ink">Sources</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SOURCES.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a></li>)}
          </ul>
        </div>
      </section>
      <LinkGrid title="More free payroll tools" links={[
        { href: '/income-tax-calculator', label: 'Income tax calculator', text: 'Old vs new regime and monthly TDS.' },
        { href: '/salary-calculator', label: 'Salary calculator', text: 'CTC to monthly in-hand pay.' },
        { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'A payslip in two minutes.' },
        { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
        { href: '/professional-tax', label: 'Professional tax by state', text: 'Slabs for every state.' },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
      ]} />
    </>
  );
}
