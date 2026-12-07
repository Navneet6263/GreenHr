'use client';

import { useState } from 'react';
import { inr } from '@/lib/calc';
import type { PtState } from '@/lib/professionalTax';
import { professionalTax } from '@/lib/ptCalc';
import { NumberField, ResultRows, Toggle } from './Field';

export function PtCalculator({ state }: { state: PtState }) {
  const [gross, setGross] = useState(30_000);
  const [woman, setWoman] = useState(false);
  const r = professionalTax(state, gross, woman);
  const period = r.periodLabel === 'month' ? 'per month' : r.periodLabel === 'half-year' ? 'per half-year' : 'per year';
  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-canvas p-5 shadow-sm sm:p-6 lg:grid-cols-2">
      <div className="space-y-4">
        <NumberField label="Monthly gross salary" value={gross} onChange={setGross} step={1000} suffix="₹ / month" />
        {state.womenSlabs?.length ? <Toggle label="Woman employee (different slabs apply)" checked={woman} onChange={setWoman} /> : null}
      </div>
      <ResultRows rows={[
        [`Professional tax ${period}`, inr(r.periodTax)],
        ...(state.specialMonth ? [[`In ${state.specialMonth.month}`, state.specialMonth.note] as [string, string]] : []),
      ]} total={[`Professional tax in ${state.name} / year`, inr(r.annual)]} />
    </div>
  );
}
