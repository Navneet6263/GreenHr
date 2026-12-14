'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, Info, TrendingDown } from 'lucide-react';
import {
  type AgeGroup, compareRegimes, HRA_50_CITIES, hraExemption, inr, OLD_REGIME, RULES, slabBreakdown,
} from '@/lib/calc';
import { NumberField, ResultRows } from './Field';
import { TAX_T, type TaxLang } from './taxLabels';

const panel = 'rounded-2xl border border-line bg-canvas p-5 shadow-sm sm:p-6';
const pct = (rate: number) => `${Math.round(rate * 100)}%`;
const lakh = (value: number, above = 'above') => (value === Infinity ? above : `₹${(value / 100_000).toLocaleString('en-IN', { maximumFractionDigits: 2 })}L`);

const AGE_VALUES: AgeGroup[] = ['below60', 'senior', 'superSenior'];

function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (value: T) => void }) {
  return (
    <fieldset className="text-sm">
      <legend className="font-medium text-ink">{label}</legend>
      <div className="mt-1 grid grid-cols-3 gap-1 rounded-lg border border-line bg-white p-1">
        {options.map((option) => (
          <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition ${value === option.value ? 'bg-brand text-white' : 'text-ink-soft hover:text-ink'}`}>{option.label}</button>
        ))}
      </div>
    </fieldset>
  );
}

/** Income tax / TDS on salary: old vs new regime side by side, with the working. */
export function IncomeTaxCalculator({ lang = 'en' }: { lang?: TaxLang }) {
  const t = TAX_T[lang];
  const AGES = AGE_VALUES.map((value, index) => ({ value, label: t.ages[index] }));
  const [gross, setGross] = useState(1_200_000);
  const [age, setAge] = useState<AgeGroup>('below60');
  const [hraExempt, setHraExempt] = useState(0);
  const [sec80C, setSec80C] = useState(150_000);
  const [sec80DSelf, setSec80DSelf] = useState(0);
  const [sec80DParents, setSec80DParents] = useState(0);
  const [homeLoan, setHomeLoan] = useState(0);
  const [nps, setNps] = useState(0);
  const [pt, setPt] = useState(2_400);
  const [showWorking, setShowWorking] = useState(false);

  const r = compareRegimes({ gross, age, hraExempt, sec80C, sec80DSelf, sec80DParents, homeLoanInterest: homeLoan, nps80CCD1B: nps, professionalTax: pt });
  const l = OLD_REGIME.limits;
  const cards = [
    { key: 'new' as const, title: t.newRegime, note: t.newNote(`₹${RULES.standardDeduction.toLocaleString('en-IN')}`), ...r.new },
    { key: 'old' as const, title: t.oldRegime, note: t.oldCardNote, ...r.old },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className={`${panel} space-y-4`}>
        <NumberField label={t.gross} value={gross} onChange={setGross} step={50_000} suffix={t.perYear} />
        <Segmented label={t.age} value={age} options={AGES} onChange={setAge} />
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-sm font-semibold text-ink">{t.oldTitle} <span className="font-normal text-ink-soft">{t.oldNote}</span></p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <NumberField label={t.hra} value={hraExempt} onChange={setHraExempt} step={10_000} suffix={t.yr} />
            <NumberField label={t.max('80C', inr(l.sec80C))} value={sec80C} onChange={setSec80C} step={10_000} suffix={t.yr} />
            <NumberField label={t.max(t.d80dSelf, inr(age === 'below60' ? l.sec80DSelf : l.sec80DSelfSenior))} value={sec80DSelf} onChange={setSec80DSelf} step={5_000} suffix={t.yr} />
            <NumberField label={t.max(t.d80dParents, inr(l.sec80DParents))} value={sec80DParents} onChange={setSec80DParents} step={5_000} suffix={t.yr} />
            <NumberField label={t.max(t.homeLoan, inr(l.homeLoanInterest))} value={homeLoan} onChange={setHomeLoan} step={10_000} suffix={t.yr} />
            <NumberField label={t.max(t.nps, inr(l.nps80CCD1B))} value={nps} onChange={setNps} step={5_000} suffix={t.yr} />
            <NumberField label={t.max(t.pt, inr(l.professionalTax))} value={pt} onChange={setPt} step={200} suffix={t.yr} />
          </div>
          <p className="mt-3 text-xs text-ink-soft">{t.pfNote} <Link href="/hra-calculator" className="font-semibold text-brand">{t.hraLink}</Link>.</p>
        </div>
      </div>

      <div className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map((card) => {
            const best = r.better === card.key;
            return (
              <div key={card.key} className={`relative rounded-2xl border p-5 ${best ? 'border-brand bg-white shadow-lg shadow-brand/10' : 'border-line bg-white'}`}>
                {best && <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-white"><Check className="h-3 w-3" aria-hidden />{t.lower}</span>}
                <p className="font-semibold text-ink">{card.title}</p>
                <p className="text-xs text-ink-soft">{card.note}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><dt className="text-ink-soft">{t.taxable}</dt><dd className="font-medium tabular-nums">{inr(card.taxable)}</dd></div>
                  <div className="flex justify-between"><dt className="text-ink-soft">{t.taxYear}</dt><dd className="font-medium tabular-nums">{inr(card.tax)}</dd></div>
                </dl>
                <div className={`mt-4 rounded-xl px-4 py-3 ${best ? 'bg-brand text-white' : 'bg-canvas text-ink'}`}>
                  <p className={`text-[11px] tracking-wider uppercase ${best ? 'text-white/75' : 'text-ink-soft'}`}>{t.tdsMonth}</p>
                  <p className="text-2xl font-bold tabular-nums">{inr(card.monthly)}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="flex items-start gap-2 rounded-xl bg-brand-soft px-4 py-3 text-sm text-brand-dark">
          <TrendingDown className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {r.saving === 0 ? t.same : t.saves(t.regimeName[r.better], inr(r.saving), inr(Math.round(r.saving / 12)))}
        </p>

        <div className="rounded-2xl border border-line bg-white">
          <button type="button" onClick={() => setShowWorking(!showWorking)} aria-expanded={showWorking} className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold text-ink">
            {t.working}<ChevronDown className={`h-4 w-4 transition ${showWorking ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          {showWorking && (
            <div className="grid gap-5 border-t border-line p-5 text-xs sm:grid-cols-2">
              {([[t.newRegime, r.new.taxable, RULES.slabs], [t.oldRegime, r.old.taxable, OLD_REGIME.slabs[age]]] as [string, number, [number, number][]][]).map(([title, taxable, slabs]) => (
                <div key={title}>
                  <p className="mb-2 font-semibold text-ink">{t.slabTax(title)}</p>
                  <table className="w-full">
                    <tbody className="divide-y divide-line">
                      {slabBreakdown(taxable, slabs).map((row) => (
                        <tr key={row.from}><td className="py-1.5 text-ink-soft">{lakh(row.from, t.above)} – {lakh(row.to, t.above)}</td><td className="py-1.5 text-right">{pct(row.rate)}</td><td className="py-1.5 text-right tabular-nums">{inr(row.tax)}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
              <p className="text-ink-soft sm:col-span-2">{t.workingNote}</p>
            </div>
          )}
        </div>
        <p className="flex gap-2 text-xs text-ink-soft"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />{t.estimate(RULES.financialYear, RULES.checkedOn)}</p>
      </div>
    </div>
  );
}

/** HRA exemption under the old regime (Income-tax Rules 2026: 50% in eight cities). */
export function HraCalculator() {
  const [basic, setBasic] = useState(40_000);
  const [hra, setHra] = useState(20_000);
  const [rent, setRent] = useState(18_000);
  const [city, setCity] = useState('Delhi');
  const city50 = HRA_50_CITIES.includes(city);
  const monthly = hraExemption({ salary: basic, hra, rent, city50 });
  const yearly = hraExemption({ salary: basic * 12, hra: hra * 12, rent: rent * 12, city50 });
  const least = Math.min(monthly.actual, monthly.rentMinus10, monthly.share);

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-canvas p-5 shadow-sm sm:p-6 lg:grid-cols-2">
      <div className="space-y-4">
        <NumberField label="Basic + DA" value={basic} onChange={setBasic} step={1000} suffix="₹ / month" />
        <NumberField label="HRA received" value={hra} onChange={setHra} step={1000} suffix="₹ / month" />
        <NumberField label="Rent you pay" value={rent} onChange={setRent} step={1000} suffix="₹ / month" />
        <label className="block text-sm">
          <span className="font-medium text-ink">City you live in</span>
          <select value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 outline-none focus:border-brand">
            <optgroup label="50% cities">{HRA_50_CITIES.map((name) => <option key={name}>{name}</option>)}</optgroup>
            <option value="Other">Any other city (40%)</option>
          </select>
        </label>
        <p className="text-xs text-ink-soft">From 1 April 2026 the 50% limit applies in {HRA_50_CITIES.length} cities: {HRA_50_CITIES.join(', ')}. Everywhere else it is 40%.</p>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-line bg-white">
          <p className="border-b border-line px-4 py-3 text-xs font-semibold tracking-wider text-ink-soft uppercase">Exempt HRA is the lowest of these (per month)</p>
          <dl className="divide-y divide-line text-sm">
            {([['HRA received', monthly.actual], ['Rent minus 10% of basic + DA', monthly.rentMinus10], [`${city50 ? '50' : '40'}% of basic + DA`, monthly.share]] as [string, number][]).map(([label, value]) => (
              <div key={label} className={`flex justify-between px-4 py-3 ${value === least ? 'bg-brand-soft font-semibold text-brand-dark' : ''}`}>
                <dt className={value === least ? '' : 'text-ink-soft'}>{label}{value === least && ' ← lowest'}</dt><dd className="tabular-nums">{inr(value)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ResultRows rows={[['Exempt HRA per month', inr(monthly.exempt)], ['Taxable HRA per year', inr(yearly.taxable)]]} total={['Exempt HRA per year', inr(yearly.exempt)]} />
        <p className="text-xs text-ink-soft">Old tax regime only. Under the new regime the whole HRA is taxable.</p>
      </div>
    </div>
  );
}
