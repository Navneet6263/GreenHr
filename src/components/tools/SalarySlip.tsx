'use client';

import { useEffect, useMemo, useState } from 'react';
import { Calculator, Lock, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { RULES } from '@/lib/calc';
import { rupeesInWords } from '@/lib/numberWords';

type Row = { id: number; label: string; amount: number };
type Details = Record<'company' | 'address' | 'name' | 'code' | 'designation' | 'department' | 'joining' | 'pan' | 'uan' | 'bank', string>;

let nextId = 100;
const row = (label: string, amount: number): Row => ({ id: nextId++, label, amount });

const START = {
  details: {
    company: 'Your Company Pvt. Ltd.', address: 'Office address, City, State PIN', name: 'Employee Name', code: 'EMP-001',
    designation: 'Executive', department: 'Operations', joining: '', pan: '', uan: '', bank: '',
  } satisfies Details,
  earnings: [row('Basic', 25_000), row('House Rent Allowance', 10_000), row('Special Allowance', 11_000), row('Conveyance', 1_600)],
  deductions: [row('Provident Fund', 3_000), row('Professional Tax', 200), row('Income Tax (TDS)', 0)],
};

const thisMonth = () => new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 7);
const money = (value: number) => value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const daysIn = (month: string) => { const [y, m] = month.split('-').map(Number); return new Date(Date.UTC(y, m, 0)).getUTCDate(); };
const monthName = (month: string) => new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month}-01T00:00:00Z`));

const input = 'w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10';

const FIELDS: { key: keyof Details; label: string; wide?: boolean }[] = [
  { key: 'company', label: 'Company name', wide: true }, { key: 'address', label: 'Company address', wide: true },
  { key: 'name', label: 'Employee name' }, { key: 'code', label: 'Employee ID' },
  { key: 'designation', label: 'Designation' }, { key: 'department', label: 'Department' },
  { key: 'joining', label: 'Date of joining' }, { key: 'pan', label: 'PAN' },
  { key: 'uan', label: 'UAN (PF)' }, { key: 'bank', label: 'Bank A/c (last 4 digits)' },
];

function RowsEditor({ title, rows, setRows }: { title: string; rows: Row[]; setRows: (rows: Row[]) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{title}</legend>
      <div className="mt-2 space-y-2">
        {rows.map((item) => (
          <div key={item.id} className="flex gap-2">
            <input aria-label={`${title} name`} value={item.label} onChange={(e) => setRows(rows.map((r) => (r.id === item.id ? { ...r, label: e.target.value } : r)))} className={`${input} min-w-0 flex-1`} />
            <input aria-label={`${item.label} amount`} type="number" min={0} inputMode="decimal" value={item.amount || ''} placeholder="0"
              onChange={(e) => setRows(rows.map((r) => (r.id === item.id ? { ...r, amount: Math.max(0, Number(e.target.value) || 0) } : r)))} className={`${input} w-28! shrink-0 text-right tabular-nums`} />
            <button type="button" onClick={() => setRows(rows.filter((r) => r.id !== item.id))} aria-label={`Remove ${item.label}`} className="grid w-9 shrink-0 place-items-center rounded-lg text-ink-soft hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" aria-hidden /></button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setRows([...rows, row('', 0)])} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand"><Plus className="h-4 w-4" aria-hidden />Add row</button>
    </fieldset>
  );
}

export function SalarySlip() {
  const [details, setDetails] = useState<Details>(START.details);
  // The page is pre-built, so the current month is set in the browser (not at build time).
  const [month, setMonth] = useState('');
  useEffect(() => { setMonth(thisMonth()); }, []);
  const [lop, setLop] = useState(0);
  const [earnings, setEarnings] = useState<Row[]>(START.earnings);
  const [deductions, setDeductions] = useState<Row[]>(START.deductions);

  const days = month ? daysIn(month) : 30;
  const totals = useMemo(() => {
    const gross = earnings.reduce((sum, item) => sum + item.amount, 0);
    // Loss of pay: per-day pay (monthly gross ÷ days in the month) × unpaid days.
    const lopAmount = lop ? Math.round((gross / days) * lop * 100) / 100 : 0;
    const deducted = deductions.reduce((sum, item) => sum + item.amount, 0) + lopAmount;
    return { gross, lopAmount, deducted, net: Math.max(0, gross - deducted) };
  }, [earnings, deductions, lop, days]);

  /** Fills PF (12% of basic up to the wage ceiling) and ESI (0.75% when gross is within the ESI ceiling). */
  function fillStatutory() {
    const basic = earnings.find((item) => /basic/i.test(item.label))?.amount ?? 0;
    const pf = Math.round(Math.min(basic, RULES.pfWageCeiling) * RULES.pfRate);
    const esi = totals.gross <= RULES.esiCeiling ? Math.ceil(totals.gross * RULES.esiEmployeeRate) : 0;
    const set = (list: Row[], match: RegExp, label: string, amount: number) =>
      list.some((item) => match.test(item.label)) ? list.map((item) => (match.test(item.label) ? { ...item, amount } : item)) : amount ? [...list, row(label, amount)] : list;
    setDeductions(set(set(deductions, /provident|^pf/i, 'Provident Fund', pf), /esi/i, 'ESI', esi));
  }

  function reset() {
    setDetails(START.details); setMonth(thisMonth()); setLop(0);
    setEarnings(START.earnings.map((item) => row(item.label, item.amount))); setDeductions(START.deductions.map((item) => row(item.label, item.amount)));
  }

  const shownDeductions = totals.lopAmount ? [...deductions, { id: -1, label: `Loss of pay (${lop} day${lop > 1 ? 's' : ''})`, amount: totals.lopAmount }] : deductions;
  const lines = Math.max(earnings.length, shownDeductions.length);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      {/* Form */}
      <div className="min-w-0 space-y-6 rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6 print:hidden">
        <p className="flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-xs text-brand-dark"><Lock className="h-4 w-4 shrink-0" aria-hidden />Everything stays in your browser. Nothing you type is sent or saved.</p>
        <p role="note" className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900"><strong>This is a sample salary slip and calculator only.</strong> Every company has its own salary structure, PF and ESI rules and policies, so change the rows and amounts to match yours. It is not a substitute for the slip issued by an employer.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <label key={field.key} className={`block text-xs font-medium text-ink ${field.wide ? 'sm:col-span-2' : ''}`}>{field.label}
              <input value={details[field.key]} onChange={(e) => setDetails({ ...details, [field.key]: e.target.value })} className={`${input} mt-1`} />
            </label>
          ))}
          <label className="block text-xs font-medium text-ink">Pay month
            <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} className={`${input} mt-1`} />
          </label>
          <label className="block text-xs font-medium text-ink">Loss of pay days
            <input type="number" min={0} max={days} value={lop || ''} placeholder="0" onChange={(e) => setLop(Math.min(days, Math.max(0, Number(e.target.value) || 0)))} className={`${input} mt-1`} />
          </label>
        </div>
        <RowsEditor title="Earnings (₹ for the month)" rows={earnings} setRows={setEarnings} />
        <RowsEditor title="Deductions (₹)" rows={deductions} setRows={setDeductions} />
        <div className="flex flex-wrap gap-2 border-t border-line pt-5">
          <button type="button" onClick={fillStatutory} className="btn-outline"><Calculator className="mr-1.5 h-4 w-4" aria-hidden />Fill PF &amp; ESI</button>
          <button type="button" onClick={reset} className="btn-ghost text-ink-soft"><RotateCcw className="mr-1.5 h-4 w-4" aria-hidden />Reset</button>
        </div>
        <p className="text-xs text-ink-soft">Enter full-month amounts; loss of pay is worked out from the unpaid days. PF is 12% of basic up to ₹{RULES.pfWageCeiling.toLocaleString('en-IN')}; ESI is 0.75% of gross when gross is ₹{RULES.esiCeiling.toLocaleString('en-IN')} or less. Change any figure by hand if your rules differ.</p>
      </div>

      {/* Payslip */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div id="payslip" className="print-area overflow-hidden rounded-2xl border border-line bg-white text-[13px] text-ink shadow-xl shadow-navy/10">
          <div className="border-b-4 border-brand px-6 pt-6 pb-4">
            <p className="text-lg font-bold">{details.company || 'Company name'}</p>
            <p className="text-xs text-ink-soft">{details.address}</p>
            <p className="mt-3 inline-block rounded-md bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-dark">Payslip{month ? ` for ${monthName(month)}` : ''}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1.5 px-6 py-4 text-xs">
            {([['Employee', details.name], ['Employee ID', details.code], ['Designation', details.designation], ['Department', details.department],
              ['Date of joining', details.joining], ['PAN', details.pan], ['UAN', details.uan], ['Bank A/c', details.bank ? `XXXX${details.bank.slice(-4)}` : ''],
              ['Days in month', String(days)], ['Paid days', String(days - lop)]] as [string, string][]).filter(([, value]) => value).map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3 border-b border-dashed border-line py-1"><dt className="text-ink-soft">{label}</dt><dd className="text-right font-medium">{value}</dd></div>
            ))}
          </dl>
          <div className="px-6">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-canvas text-left">
                  <th scope="col" className="px-2 py-2 font-semibold">Earnings</th><th scope="col" className="px-2 py-2 text-right font-semibold">₹</th>
                  <th scope="col" className="border-l border-line px-2 py-2 font-semibold">Deductions</th><th scope="col" className="px-2 py-2 text-right font-semibold">₹</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: lines }, (_, index) => (
                  <tr key={index} className="border-b border-line/70">
                    <td className="px-2 py-1.5">{earnings[index]?.label}</td><td className="px-2 py-1.5 text-right tabular-nums">{earnings[index] ? money(earnings[index].amount) : ''}</td>
                    <td className="border-l border-line px-2 py-1.5">{shownDeductions[index]?.label}</td><td className="px-2 py-1.5 text-right tabular-nums">{shownDeductions[index] ? money(shownDeductions[index].amount) : ''}</td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td className="px-2 py-2">Gross earnings</td><td className="px-2 py-2 text-right tabular-nums">{money(totals.gross)}</td>
                  <td className="border-l border-line px-2 py-2">Total deductions</td><td className="px-2 py-2 text-right tabular-nums">{money(totals.deducted)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mx-6 my-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-brand px-4 py-3 text-white">
            <span className="text-xs tracking-wider text-white/80 uppercase">Net pay</span>
            <span className="text-xl font-bold tabular-nums">₹{money(totals.net)}</span>
            <span className="w-full text-xs text-white/85">{rupeesInWords(totals.net)}</span>
          </div>
          <p className="px-6 pb-5 text-[11px] text-ink-soft">Sample salary slip format. Salary structures and deductions differ from company to company; the employer’s payroll records are final.</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
          <button type="button" onClick={() => window.print()} className="btn-primary px-5 py-3" data-track="payslip_print"><Printer className="mr-2 h-4 w-4" aria-hidden />Print / Save as PDF</button>
          <p className="text-xs text-ink-soft">In the print window, choose “Save as PDF”.</p>
        </div>
      </div>
    </div>
  );
}
