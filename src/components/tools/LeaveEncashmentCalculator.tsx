'use client';

import { useState } from 'react';
import { inr, leaveEncashment } from '@/lib/calc';
import { NumberField, ResultRows, Toggle } from './Field';

export function LeaveEncashmentCalculator() {
  const [lastWage, setLastWage] = useState(60_000);
  const [averageWage, setAverageWage] = useState(57_000);
  const [leaveDays, setLeaveDays] = useState(120);
  const [years, setYears] = useState(8);
  const [divisor, setDivisor] = useState<30 | 26>(30);
  const [earlier, setEarlier] = useState(0);
  const [onExit, setOnExit] = useState(true);
  const r = leaveEncashment({ lastWage, averageWage, leaveDays, completedYears: years, divisor, earlierExempt: earlier, onExit });
  const least = r.limits ? Math.min(r.limits.received, r.limits.leaveValue, r.limits.tenMonths, r.limits.cap) : 0;

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-canvas p-5 shadow-sm sm:p-6 lg:grid-cols-2">
      <div className="space-y-4">
        <NumberField label="Last drawn basic + DA" value={lastWage} onChange={setLastWage} step={1000} suffix="₹ / month" />
        <NumberField label="Unused earned leave" value={leaveDays} onChange={setLeaveDays} step={5} suffix="days" />
        <fieldset className="text-sm">
          <legend className="font-medium text-ink">Your company divides the monthly wage by</legend>
          <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg border border-line bg-white p-1">
            {([30, 26] as const).map((d) => (
              <button key={d} type="button" aria-pressed={divisor === d} onClick={() => setDivisor(d)} className={`rounded-md px-2 py-1.5 text-xs font-medium transition ${divisor === d ? 'bg-brand text-white' : 'text-ink-soft hover:text-ink'}`}>{d} days</button>
            ))}
          </div>
        </fieldset>
        <Toggle label="Paid on retirement or resignation" checked={onExit} onChange={setOnExit} />
        {onExit && (
          <div className="space-y-4 rounded-xl border border-line bg-white p-4">
            <p className="text-sm font-semibold text-ink">For the tax exemption</p>
            <NumberField label="Average basic + DA, last 10 months" value={averageWage} onChange={setAverageWage} step={1000} suffix="₹ / month" />
            <NumberField label="Completed years of service" value={years} onChange={setYears} step={1} suffix="years" />
            <NumberField label="Leave encashment exempted earlier" value={earlier} onChange={setEarlier} step={10_000} suffix="₹" />
          </div>
        )}
      </div>
      <div className="space-y-4">
        {r.limits && (
          <div className="rounded-xl border border-line bg-white">
            <p className="border-b border-line px-4 py-3 text-xs font-semibold tracking-wider text-ink-soft uppercase">Tax-free part is the lowest of these</p>
            <dl className="divide-y divide-line text-sm">
              {([['Amount received', r.limits.received], ['Leave (max 30 days per year) × average pay', r.limits.leaveValue], ['10 months’ average pay', r.limits.tenMonths], ['₹25 lakh minus earlier exemptions', r.limits.cap]] as [string, number][]).map(([label, value]) => (
                <div key={label} className={`flex justify-between gap-3 px-4 py-3 ${value === least ? 'bg-brand-soft font-semibold text-brand-dark' : ''}`}>
                  <dt className={value === least ? '' : 'text-ink-soft'}>{label}</dt><dd className="tabular-nums">{inr(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <ResultRows rows={[['Leave encashment amount', inr(r.amount)], ['Tax-free', inr(r.exempt)]]} total={['Taxable', inr(r.taxable)]} />
        <p className="text-xs text-ink-soft">{onExit ? 'For non-government employees. Government employees’ leave encashment on retirement is fully tax-free.' : 'Leave encashed while still in service is fully taxable as salary.'}</p>
      </div>
    </div>
  );
}
