import type { Metadata } from 'next';
import Link from 'next/link';
import { Receipt } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { FactTiles, PageHero } from '@/components/PageHero';
import { CtaBand, CtaButtons, FaqList } from '@/components/Sections';
import { RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { PT_CHECKED_ON, PT_STATES } from '@/lib/professionalTax';
import { breadcrumbLd, faqLd } from '@/lib/schema';

const FY = `FY ${RULES.financialYear}`;
const DESCRIPTION = `Professional tax slab rates for every Indian state and UT, ${FY}: which states levy PT on salary, monthly or half-yearly slabs, special months and the ₹2,500 annual cap.`;

export const metadata: Metadata = {
  title: { absolute: `Professional Tax Slab Rates by State (${FY}) | GreenHR` },
  description: DESCRIPTION,
  keywords: ['professional tax slab', 'professional tax rates state wise', 'professional tax in India', 'PT slab rates 2026-27', 'which states have professional tax'],
  alternates: { canonical: '/professional-tax' },
  openGraph: og('Professional Tax Slab Rates by State | GreenHR', DESCRIPTION, '/professional-tax'),
};

const BASIS = { monthly: 'Monthly', 'half-yearly': 'Half-yearly', annual: 'Yearly', none: '—' } as const;

const FAQS = [
  { q: 'What is professional tax?', a: 'A tax that states charge on income from employment, trades and professions. For salaried staff the employer deducts it from salary and pays it to the state.' },
  { q: 'What is the maximum professional tax in a year?', a: 'The Constitution caps it at ₹2,500 per person per year, whichever state you work in.' },
  { q: 'Which states do not have professional tax?', a: `Delhi, Uttar Pradesh, Haryana, Rajasthan and several other states and UTs do not levy it on salaries. Odisha abolished it from 1 April 2026. The full list is on this page.` },
  { q: 'Is professional tax deductible from income tax?', a: 'Under the old tax regime, yes. Under the new tax regime it is still deducted from salary but does not reduce taxable income.' },
  { q: 'Which state’s PT applies to an employee?', a: 'The state where the employee works. A company with offices in several states deducts each employee’s PT by their work location.' },
];

export default function PtHub() {
  const levying = PT_STATES.filter((state) => state.levies).sort((a, b) => a.name.localeCompare(b.name));
  const none = PT_STATES.filter((state) => !state.levies).sort((a, b) => a.name.localeCompare(b.name));
  const halfYearly = levying.filter((state) => state.basis === 'half-yearly').length;

  return (
    <>
      <JsonLd data={[faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Professional tax', path: '/professional-tax' }])]} />
      <PageHero crumbs={[{ label: 'Professional tax' }]} eyebrow={{ icon: <Receipt className="h-3.5 w-3.5" aria-hidden />, text: `Checked on ${PT_CHECKED_ON}` }}
        title="Professional tax slab rates for every state"
        subtitle={<>Professional tax is a state tax on salaries that the employer deducts every month. Each state sets its own slabs — and some don’t charge it at all. Pick a state for its slabs and a free calculator.</>}
        points={['Latest 2026 changes', 'Special months shown', 'Free PT calculator']} actions={<CtaButtons demoHref="/contact" />}
        footer={<FactTiles items={[{ value: levying.length, label: 'states & UTs levy PT' }, { value: none.length, label: 'states & UTs with no PT' }, { value: '₹2,500', label: 'maximum in a year' }, { value: halfYearly, label: 'charge it half-yearly' }]} />} />

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-2">States that levy professional tax</h2>
          <p className="mb-8 text-ink-soft">Highest slab shown. Open a state for the full table and calculator.</p>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-canvas text-left text-xs text-ink-soft">
                <tr><th className="px-5 py-3 font-medium">State / UT</th><th className="px-5 py-3 font-medium">Deducted</th><th className="px-5 py-3 font-medium">Highest slab</th><th className="px-5 py-3 font-medium">Note</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {levying.map((state) => {
                  const top = state.slabs[state.slabs.length - 1]?.tax;
                  return (
                    <tr key={state.slug} className="transition hover:bg-brand-soft/40">
                      <td className="px-5 py-3"><Link href={`/professional-tax/${state.slug}`} className="font-semibold text-ink hover:text-brand">{state.name}</Link></td>
                      <td className="px-5 py-3 text-ink-soft">{BASIS[state.basis]}</td>
                      <td className="px-5 py-3 font-medium text-ink">{top ? `₹${top.toLocaleString('en-IN')}` : '—'}</td>
                      <td className="px-5 py-3 text-xs text-ink-soft">{state.specialMonth ? `${state.specialMonth.month}: ₹${state.specialMonth.tax}` : state.confidence !== 'high' ? 'Sources differ' : ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="wrap">
          <h2 className="h2 mb-2">No professional tax on salaries</h2>
          <p className="mb-8 text-ink-soft">Employers in these states and UTs don’t deduct PT from salary.</p>
          <div className="flex flex-wrap gap-2">
            {none.map((state) => <Link key={state.slug} href={`/professional-tax/${state.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink hover:border-brand hover:text-brand">{state.name}</Link>)}
          </div>
        </div>
      </section>

      <FaqList faqs={FAQS} title="Professional tax: FAQs" />
      <CtaBand title="PT for every state, deducted automatically" text="GreenHR payroll applies each employee’s state slabs, special months and the annual cap." />
    </>
  );
}
