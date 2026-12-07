'use client';

import { useState } from 'react';
import { esi, gratuity, inr, pfSplit, RULES, salaryBreakup } from '@/lib/calc';
import { NumberField, ResultRows, Toggle } from './Field';
import { CALC_LABELS, type CalcLang } from './labels';

const grid = 'grid gap-6 rounded-2xl border border-line bg-canvas p-5 shadow-sm sm:p-6 lg:grid-cols-2';
const lakhs = (value: number) => `₹${(value / 100_000).toFixed(0)} lakh`;
const ceiling = inr(RULES.pfWageCeiling);

export function SalaryCalculator({ lang = 'en' }: { lang?: CalcLang }) {
  const t = CALC_LABELS[lang];
  const [ctc, setCtc] = useState(1_200_000);
  const [basicPct, setBasicPct] = useState(50);
  const [pt, setPt] = useState(200);
  const [capped, setCapped] = useState(true);
  const r = salaryBreakup({ ctc, basicShare: Math.min(basicPct, 100) / 100, monthlyPt: pt, pfCapped: capped });
  return (
    <div className={grid}>
      <div className="space-y-4">
        <NumberField label={t.ctc} value={ctc} onChange={setCtc} step={50_000} suffix={t.perYear} />
        <NumberField label={t.basicPct} value={basicPct} onChange={setBasicPct} step={5} suffix="%" />
        <NumberField label={t.pt} value={pt} onChange={setPt} step={50} suffix={t.perMonth} />
        <Toggle label={t.restrictPf(ceiling)} checked={capped} onChange={setCapped} />
      </div>
      <ResultRows rows={[
        [t.gross, inr(r.grossMonthly)],
        [t.basic, inr(r.basicMonthly)],
        [t.employerPf, inr(r.employerPfMonthly)],
        [t.employeePf, `− ${inr(r.employeePfMonthly)}`],
        [t.profTax, `− ${inr(r.ptMonthly)}`],
        [t.incomeTax(inr(r.taxAnnual)), `− ${inr(r.taxMonthly)}`],
      ]} total={[t.inHand, inr(r.inHandMonthly)]} />
    </div>
  );
}

export function PfCalculator({ lang = 'en' }: { lang?: CalcLang }) {
  const t = CALC_LABELS[lang];
  const [wage, setWage] = useState(30_000);
  const [capped, setCapped] = useState(true);
  const r = pfSplit(wage, capped);
  return (
    <div className={grid}>
      <div className="space-y-4">
        <NumberField label={t.basicDa} value={wage} onChange={setWage} step={1000} suffix={t.perMonth} />
        <Toggle label={t.restrictPf(ceiling)} checked={capped} onChange={setCapped} />
        <p className="text-xs text-ink-soft">{t.epsNote(RULES.checkedOn)}</p>
      </div>
      <ResultRows rows={[[t.pfWages, inr(r.pfWage)], [t.pfEmployee, inr(r.employee)], [t.eps, inr(r.eps)], [t.epf, inr(r.epf)]]}
        total={[t.pfTotal, inr(r.employee + r.employerTotal)]} />
    </div>
  );
}

export function GratuityCalculator({ lang = 'en' }: { lang?: CalcLang }) {
  const t = CALC_LABELS[lang];
  const [wage, setWage] = useState(30_000);
  const [years, setYears] = useState(5);
  const [months, setMonths] = useState(0);
  const [fixedTerm, setFixedTerm] = useState(false);
  const r = gratuity({ wage, years, months: Math.min(months, 11), fixedTerm });
  return (
    <div className={grid}>
      <div className="space-y-4">
        <NumberField label={t.lastWage} value={wage} onChange={setWage} step={1000} suffix={t.perMonth} />
        <div className="grid grid-cols-2 gap-3">
          <NumberField label={t.years} value={years} onChange={setYears} step={1} />
          <NumberField label={t.months} value={months} onChange={setMonths} step={1} />
        </div>
        <Toggle label={t.fixedTerm} checked={fixedTerm} onChange={setFixedTerm} />
      </div>
      <div className="space-y-3">
        <ResultRows rows={[[t.eligible, r.eligible ? t.yes : t.no(r.minYears)], [t.counted, `${r.countedYears} ${t.yearsUnit}`]]} total={[t.gratuity, inr(r.amount)]} />
        {r.capped && <p className="text-xs text-ink-soft">{t.capped(lakhs(RULES.gratuityCap))}</p>}
      </div>
    </div>
  );
}

export function EsiCalculator({ lang = 'en' }: { lang?: CalcLang }) {
  const t = CALC_LABELS[lang];
  const [gross, setGross] = useState(18_000);
  const [days, setDays] = useState(26);
  const [disabled, setDisabled] = useState(false);
  const r = esi({ gross, daysWorked: Math.min(days, 31), disabled });
  return (
    <div className={grid}>
      <div className="space-y-4">
        <NumberField label={t.esiGross} value={gross} onChange={setGross} step={500} suffix={t.perMonth} />
        <NumberField label={t.days} value={days} onChange={setDays} step={1} min={1} />
        <Toggle label={t.disabled} checked={disabled} onChange={setDisabled} />
      </div>
      <ResultRows rows={[
        [t.esiCovered, r.covered ? t.yes : t.esiNotCovered(inr(r.ceiling))],
        [t.dailyWage, inr(r.dailyWage)],
        [t.esiEmployee, r.employeeExempt ? t.esiExempt : inr(r.employee)],
        [t.esiEmployer, inr(r.employer)],
      ]} total={[t.esiTotal, inr(r.total)]} />
    </div>
  );
}
