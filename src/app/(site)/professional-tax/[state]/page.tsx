import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Receipt } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { CtaBand, FaqList, LinkGrid } from '@/components/Sections';
import { PtCalculator } from '@/components/tools/PtCalculator';
import { RULES } from '@/lib/calc';
import { stateBySlug } from '@/lib/locations';
import { og } from '@/lib/meta';
import { PT_CHECKED_ON, PT_STATES, type PtState } from '@/lib/professionalTax';
import { slabRange } from '@/lib/ptCalc';
import { breadcrumbLd, faqLd } from '@/lib/schema';

type Props = { params: Promise<{ state: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PT_STATES.map((state) => ({ state: state.slug }));

const FY = `FY ${RULES.financialYear}`;
const find = (slug: string) => PT_STATES.find((state) => state.slug === slug);
const basisText = { monthly: 'per month', 'half-yearly': 'per half-year', annual: 'per year', none: '' } as const;

function copy(state: PtState) {
  if (!state.levies && state.confidence === 'low') return {
    title: `Professional Tax in ${state.name}: Applicable or Not?`,
    description: `Is professional tax deducted from salary in ${state.name} (${state.hindi})? What the state law says, what employers do in practice, and what to confirm.`,
    h1: `Is there professional tax in ${state.name}?`,
  };
  if (!state.levies) return {
    title: `Professional Tax in ${state.name}: Applicable or Not?`,
    description: `${state.name} (${state.hindi}) does not levy professional tax on salaried employees. See what employers in ${state.name} deduct instead and check PT rules for other states.`,
    h1: `Is there professional tax in ${state.name}?`,
  };
  return {
    title: `Professional Tax in ${state.name}: Slab Rates ${FY}`,
    description: `${state.name} professional tax (${state.hindi} प्रोफेशनल टैक्स) slab rates for ${FY}, ${state.basis} basis, maximum ₹${state.annualMax.toLocaleString('en-IN')} a year. Free PT calculator for salaried employees.`,
    h1: `Professional tax in ${state.name}: slab rates ${FY}`,
  };
}

function faqs(state: PtState) {
  if (!state.levies) return [
    { q: `Is professional tax deducted from salary in ${state.name}?`, a: `No. ${state.name} does not levy professional tax on salaried employees, so no PT is deducted from salary.` },
    { q: 'What if an employee works in another state?', a: 'Professional tax follows the state where the employee works. If they are based in a state that levies PT, that state’s slabs apply.' },
  ];
  const top = state.slabs[state.slabs.length - 1];
  return [
    { q: `What is the professional tax rate in ${state.name}?`, a: `${state.name} charges professional tax ${basisText[state.basis]} by salary slab, up to ₹${top.tax.toLocaleString('en-IN')} ${basisText[state.basis]} on the highest slab${state.specialMonth ? `, with ${state.specialMonth.note.toLowerCase()}` : ''}. The full table is above.` },
    { q: 'What is the maximum professional tax in a year?', a: `The Constitution caps professional tax at ₹2,500 per person per year. In ${state.name} the maximum is ₹${state.annualMax.toLocaleString('en-IN')}.` },
    { q: 'Who deducts and pays professional tax?', a: `The employer deducts it from salary and deposits it with the ${state.name} government, along with the returns the state requires.` },
    { q: 'Is professional tax deductible from income tax?', a: 'Under the old tax regime, yes. Under the new tax regime, professional tax does not reduce taxable income.' },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = find((await params).state);
  if (!state) return {};
  const c = copy(state);
  const path = `/professional-tax/${state.slug}`;
  return {
    title: { absolute: c.title }, description: c.description, alternates: { canonical: path }, openGraph: og(c.title, c.description, path),
    keywords: [`professional tax in ${state.name}`, `professional tax ${state.name}`, `${state.name} professional tax slab`, `PT in ${state.name}`, `${state.name} PT rates ${RULES.financialYear}`, `${state.hindi} प्रोफेशनल टैक्स`],
  };
}

export default async function PtStatePage({ params }: Props) {
  const state = find((await params).state);
  if (!state) notFound();
  const c = copy(state);
  const path = `/professional-tax/${state.slug}`;
  // Every other state, so each state page links to all the rest (no page depends only on the hub for links).
  const others = PT_STATES.filter((item) => item.slug !== state.slug);
  const qa = faqs(state);

  return (
    <>
      <JsonLd data={[faqLd(qa), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Professional tax', path: '/professional-tax' }, { name: state.name, path }])]} />
      <PageHero crumbs={[{ label: 'Professional tax', href: '/professional-tax' }, { label: state.name }]}
        eyebrow={{ icon: <Receipt className="h-3.5 w-3.5" aria-hidden />, text: `${state.hindi} · checked on ${PT_CHECKED_ON}` }}
        title={c.h1}
        subtitle={state.levies
          ? `Professional tax in ${state.name} is charged ${basisText[state.basis]} on salary slabs${state.act ? ` under the ${state.act}` : ''}. The employer deducts it from salary. Maximum ₹${state.annualMax.toLocaleString('en-IN')} a year.`
          : `No. ${state.name} does not levy professional tax on salaried employees, so nothing is deducted from salary for PT.`}
        points={state.levies ? ['Full slab table', 'Free PT calculator', FY] : ['No PT on salary', 'PF, ESIC and TDS still apply', FY]} />

      {state.levies && state.slabs.length > 0 && (
        <section className="pb-12">
          <div className="wrap space-y-8">
            <PtCalculator state={state} />
            <SlabTable title={`${state.name} professional tax slabs${state.womenSlabs?.length ? ' (men)' : ''}`} state={state} slabs={state.slabs} />
            {state.womenSlabs?.length ? <SlabTable title={`${state.name} professional tax slabs (women)`} state={state} slabs={state.womenSlabs} /> : null}
            {state.specialMonth && <p className="text-sm text-ink-soft"><strong className="text-ink">{state.specialMonth.month}:</strong> {state.specialMonth.note}</p>}
            {state.notes && <p className="text-sm text-ink-soft">{state.notes}</p>}
          </div>
        </section>
      )}

      {state.confidence !== 'high' && (
        <section className="pb-6"><div className="wrap">
          <p role="note" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            Published sources differ for {state.name}{state.notes ? `: ${state.notes.trim().replace(/\.?$/, '.')}` : '.'} Please confirm the current rates with the {state.name} tax department before deducting.
          </p>
        </div></section>
      )}

      <section className="pb-6">
        <div className="wrap text-xs text-ink-soft">
          Checked on {PT_CHECKED_ON}. {state.authorityUrl && <>Official source: <a href={state.authorityUrl} rel="nofollow noopener" target="_blank" className="text-brand underline">{state.name} tax department</a>. </>}
          Rates can change; confirm with the department before filing. GreenHR payroll deducts PT by each employee’s state automatically. <Link href="/features/statutory-compliance-software" className="font-semibold text-brand">see compliance</Link>.
        </div>
      </section>

      {stateBySlug(state.slug) && (
        <section className="pb-10"><div className="wrap">
          <Link href={`/hrms-software/${state.slug}`} className="flex items-center justify-between rounded-2xl border border-line bg-white p-5 hover:border-brand">
            <span><span className="block font-semibold text-ink">HRMS & payroll software in {state.name}</span><span className="text-sm text-ink-soft">State rules, local industries and city pages</span></span>
            <span className="text-brand">→</span>
          </Link>
        </div></section>
      )}
      <FaqList faqs={qa} title={`Professional tax in ${state.name}: FAQs`} />
      <section className="cv-auto py-12">
        <div className="wrap">
          <h2 className="h2">Professional tax in other states</h2>
          {([['States that charge professional tax', others.filter((item) => item.levies)], ['States and UTs with no professional tax', others.filter((item) => !item.levies)]] as [string, typeof others][]).map(([heading, list]) => (
            <div key={heading} className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-ink-soft uppercase">{heading}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {list.map((item) => <li key={item.slug}><Link href={`/professional-tax/${item.slug}`} className="inline-block rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink transition hover:border-brand hover:text-brand">{item.name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Deduct PT for every state automatically" text="GreenHR payroll applies each state’s slabs, special months and annual caps." />
    </>
  );
}

function SlabTable({ title, state, slabs }: { title: string; state: PtState; slabs: PtState['slabs'] }) {
  const unit = state.basis === 'half-yearly' ? 'Half-yearly gross salary' : state.basis === 'annual' ? 'Annual gross salary' : 'Monthly gross salary';
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full text-sm">
        <caption className="px-4 pt-4 text-left font-semibold text-ink">{title}</caption>
        <thead><tr className="text-left text-xs text-ink-soft"><th className="px-4 py-3 font-medium">{unit}</th><th className="px-4 py-3 font-medium">Professional tax {basisText[state.basis]}</th></tr></thead>
        <tbody className="divide-y divide-line">
          {slabs.map((slab, index) => <tr key={index}><td className="px-4 py-3 text-ink">{slabRange(slabs, index)}</td><td className="px-4 py-3 font-medium text-ink">{slab.tax ? `₹${slab.tax.toLocaleString('en-IN')}` : 'Nil'}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
