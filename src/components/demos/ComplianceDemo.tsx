import { Frame, Tick } from './Frame';

const ITEMS = [
  { name: 'Form A', detail: 'Employee register', step: 1 },
  { name: 'Form B', detail: 'Wage register', step: 2 },
  { name: 'Form C', detail: 'Deductions & recoveries', step: 3 },
  { name: 'Form D', detail: 'Attendance register', step: 4 },
  { name: 'PF ECR', detail: 'Electronic challan cum return', step: 5 },
  { name: 'ESIC', detail: 'Monthly contribution challan', step: 6 },
  { name: 'PT return', detail: 'State professional tax', step: 7 },
];

/** Statutory registers and challans generate one by one, then the labour-codes badge appears. */
export function ComplianceDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Compliance" className={className}
      caption="Statutory registers Form A, B, C and D, the PF ECR, ESIC challan and PT return are generated one after another for November, ending with a badge saying new labour codes ready.">
      <div className="flex h-full flex-col px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-ink">Statutory compliance</p>
            <p className="truncate text-[10px] text-ink-soft">November 2026 · auto-generated from payroll</p>
          </div>
          <span className="demo-s8 inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-2 py-1 text-[9px] font-semibold text-white shadow-md">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>
            New labour codes ready
          </span>
        </div>

        <ul className="mt-2.5 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white shadow-sm">
          {ITEMS.map((item) => (
            <li key={item.name} className="flex h-8 items-center gap-2.5 px-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-canvas text-ink-soft">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></svg>
              </span>
              <p className="min-w-0 flex-1 truncate text-[11px]">
                <span className="font-semibold text-ink">{item.name}</span>
                <span className="text-ink-soft"> · {item.detail}</span>
              </p>
              <span className="relative h-4 w-[64px] shrink-0 text-right text-[10px]">
                <span className={`demo-h${item.step} absolute inset-0 text-ink-soft`}>Generating…</span>
                <span className={`demo-s${item.step} absolute inset-0 font-semibold text-brand-dark`}>Ready</span>
              </span>
              <Tick step={item.step} />
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
