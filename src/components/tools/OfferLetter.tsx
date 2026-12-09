'use client';

import { useEffect, useState } from 'react';
import { Lock, Printer, RotateCcw } from 'lucide-react';
import { numberToWords } from '@/lib/numberWords';

type Fields = {
  company: string; address: string; candidate: string; candidateAddress: string; role: string; department: string; location: string;
  manager: string; joining: string; validTill: string; ctc: number; probation: number; notice: number; hours: string; signatory: string; signatoryTitle: string;
};

const START: Fields = {
  company: 'Your Company Pvt. Ltd.', address: 'Office address, City, State PIN', candidate: 'Candidate Name', candidateAddress: 'City',
  role: 'Sales Executive', department: 'Sales', location: 'Noida', manager: 'Sales Manager', joining: '', validTill: '',
  ctc: 420_000, probation: 6, notice: 30, hours: '9:30 am to 6:30 pm, Monday to Saturday', signatory: 'Authorised Signatory', signatoryTitle: 'HR Manager',
};

const input = 'w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10';
const istDate = (offsetDays = 0) => new Date(Date.now() + 330 * 60_000 + offsetDays * 86_400_000).toISOString().slice(0, 10);
const longDate = (iso: string) => (iso ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`)) : '____________');
const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`;

const TEXT_FIELDS: { key: keyof Fields; label: string; wide?: boolean; type?: string }[] = [
  { key: 'company', label: 'Company name', wide: true }, { key: 'address', label: 'Company address', wide: true },
  { key: 'candidate', label: 'Candidate name' }, { key: 'candidateAddress', label: 'Candidate city / address' },
  { key: 'role', label: 'Job title' }, { key: 'department', label: 'Department' },
  { key: 'location', label: 'Work location' }, { key: 'manager', label: 'Reports to' },
  { key: 'joining', label: 'Joining date', type: 'date' }, { key: 'validTill', label: 'Accept offer by', type: 'date' },
  { key: 'hours', label: 'Working hours', wide: true },
  { key: 'signatory', label: 'Signed by (name)' }, { key: 'signatoryTitle', label: 'Signatory designation' },
];

export function OfferLetter() {
  const [f, setF] = useState<Fields>(START);
  // Dates are filled in the browser: the page is pre-built, so build-time dates would go stale.
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(istDate());
    setF((current) => ({ ...current, joining: current.joining || istDate(15), validTill: current.validTill || istDate(7) }));
  }, []);
  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => setF({ ...f, [key]: value });
  const first = f.candidate.trim().split(/\s+/)[0] || 'Candidate';

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div className="min-w-0 space-y-5 rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6 print:hidden">
        <p className="flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-xs text-brand-dark"><Lock className="h-4 w-4 shrink-0" aria-hidden />Everything stays in your browser. Nothing you type is sent or saved.</p>
        <p role="note" className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900"><strong>Sample format.</strong> Offer terms differ by company and role. Edit the wording to match your policies, and have it checked before you send it.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {TEXT_FIELDS.map((field) => (
            <label key={field.key} className={`block text-xs font-medium text-ink ${field.wide ? 'sm:col-span-2' : ''}`}>{field.label}
              <input type={field.type ?? 'text'} value={String(f[field.key])} onChange={(e) => set(field.key, e.target.value as never)} className={`${input} mt-1`} />
            </label>
          ))}
          <label className="block text-xs font-medium text-ink">Annual CTC (₹)
            <input type="number" min={0} step={1000} value={f.ctc || ''} onChange={(e) => set('ctc', Math.max(0, Number(e.target.value) || 0))} className={`${input} mt-1 tabular-nums`} />
          </label>
          <label className="block text-xs font-medium text-ink">Probation (months)
            <input type="number" min={0} max={24} value={f.probation} onChange={(e) => set('probation', Math.max(0, Number(e.target.value) || 0))} className={`${input} mt-1`} />
          </label>
          <label className="block text-xs font-medium text-ink">Notice period (days)
            <input type="number" min={0} max={180} value={f.notice} onChange={(e) => set('notice', Math.max(0, Number(e.target.value) || 0))} className={`${input} mt-1`} />
          </label>
        </div>
        <button type="button" onClick={() => setF({ ...START, joining: istDate(15), validTill: istDate(7) })} className="btn-ghost text-ink-soft"><RotateCcw className="mr-1.5 h-4 w-4" aria-hidden />Reset</button>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <article id="offer-letter" className="print-area rounded-2xl border border-line bg-white p-7 text-[13.5px] leading-relaxed text-ink shadow-xl shadow-navy/10 sm:p-9">
          <header className="border-b-4 border-brand pb-4">
            <p className="text-lg font-bold">{f.company}</p>
            <p className="text-xs text-ink-soft">{f.address}</p>
          </header>
          <p className="mt-5 text-right text-xs text-ink-soft">Date: {longDate(today)}</p>
          <p className="mt-2">To,<br /><span className="font-semibold">{f.candidate}</span><br />{f.candidateAddress}</p>
          <p className="mt-5 font-semibold">Subject: Offer of employment as {f.role}</p>
          <p className="mt-4">Dear {first},</p>
          <p className="mt-3">We are pleased to offer you the position of <strong>{f.role}</strong> in the {f.department} team at {f.company}, based in {f.location}. You will report to the {f.manager}.</p>
          <p className="mt-3">Your annual cost to company (CTC) will be <strong>{rupees(f.ctc)}</strong> (Rupees {numberToWords(f.ctc)} only). The salary break-up, including statutory contributions such as PF and ESI where they apply, is given in Annexure A.</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li><strong>Joining date:</strong> {longDate(f.joining)}. Please bring the documents listed by HR on your first day.</li>
            <li><strong>Probation:</strong> {f.probation ? `${f.probation} months from your joining date, after which your employment will be confirmed in writing.` : 'Not applicable.'}</li>
            <li><strong>Working hours:</strong> {f.hours}.</li>
            <li><strong>Notice period:</strong> {f.notice} days from either side{f.probation ? ' after confirmation' : ''}, or salary in lieu of notice as per company policy.</li>
            <li><strong>Policies:</strong> You will follow the company’s policies on leave, conduct, confidentiality and data security as amended from time to time.</li>
            <li><strong>Documents:</strong> This offer depends on satisfactory verification of your documents and references.</li>
          </ol>
          <p className="mt-4">A detailed appointment letter will be issued on joining. Please sign and return a copy of this letter by <strong>{longDate(f.validTill)}</strong> to accept the offer; after that date the offer lapses.</p>
          <p className="mt-4">We look forward to working with you.</p>
          <div className="mt-8 grid grid-cols-2 gap-8 text-sm">
            <div><p className="h-10" /><p className="border-t border-ink/30 pt-1.5 font-semibold">{f.signatory}</p><p className="text-xs text-ink-soft">{f.signatoryTitle}, {f.company}</p></div>
            <div><p className="h-10" /><p className="border-t border-ink/30 pt-1.5 font-semibold">Accepted by {f.candidate}</p><p className="text-xs text-ink-soft">Signature and date</p></div>
          </div>
        </article>
        <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
          <button type="button" onClick={() => window.print()} className="btn-primary px-5 py-3" data-track="offer_letter_print"><Printer className="mr-2 h-4 w-4" aria-hidden />Print / Save as PDF</button>
          <p className="text-xs text-ink-soft">Print on your letterhead, or choose “Save as PDF”.</p>
        </div>
      </div>
    </div>
  );
}
