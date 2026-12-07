import Link from 'next/link';
import { ArrowRight, Receipt, Scale, ShieldCheck } from 'lucide-react';
import { ptSummary } from '@/lib/locations';
import type { StateInfo } from '@/lib/locations/types';
import { PT_STATES } from '@/lib/professionalTax';

/** State-specific compliance facts: professional tax (verified data), Shops & Establishments Act, Labour Welfare Fund. */
export function ComplianceBlock({ state, place }: { state: StateInfo; place: string }) {
  const pt = ptSummary(state.slug);
  const hasPtPage = PT_STATES.some((item) => item.slug === state.slug);
  const rows = [
    { icon: <Receipt className="h-5 w-5" aria-hidden />, title: 'Professional tax', text: pt.text, link: hasPtPage ? { href: `/professional-tax/${state.slug}`, label: `${state.name} PT slabs` } : undefined },
    ...(state.shopsAct ? [{ icon: <Scale className="h-5 w-5" aria-hidden />, title: 'Shops & establishments', text: state.shopsAct, link: undefined }] : []),
    ...(state.lwf ? [{ icon: <ShieldCheck className="h-5 w-5" aria-hidden />, title: 'Labour Welfare Fund', text: state.lwf.text, link: undefined }] : []),
  ];
  return (
    <section className="py-20">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">Compliance</p>
          <h2 className="h2 mt-2">Payroll rules that apply in {place}</h2>
          <p className="mt-4 text-ink-soft">GreenHR applies these state rules in payroll alongside PF, ESIC, TDS and the new labour codes, and keeps Form A–D registers current.</p>
          <Link href="/features/statutory-compliance-software" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">How GreenHR handles compliance <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
          {rows.map((row) => (
            <li key={row.title} className="flex gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">{row.icon}</span>
              <div>
                <p className="font-semibold text-ink">{row.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{row.text}</p>
                {row.link && <Link href={row.link.href} className="mt-2 inline-block text-sm font-semibold text-brand">{row.link.label} →</Link>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
