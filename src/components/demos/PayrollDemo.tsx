import { Frame, Tick } from './Frame';

const STEPS = [
  { label: 'Attendance & leave synced', detail: '248 employees · 30 days', step: 2 },
  { label: 'PF · ESIC · PT · TDS computed', detail: 'As per new labour codes', step: 3 },
  { label: 'Provisional payroll reviewed', detail: 'Variance vs last month checked', step: 4 },
  { label: 'Payslips generated', detail: 'Shared on app & WhatsApp', step: 5 },
];

/** One click runs payroll: each stage ticks in sequence, then the summary appears. */
export function PayrollDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Payroll" className={className}
      caption="The HR user clicks Run payroll. Attendance and leave sync, PF, ESIC, PT and TDS are computed, provisional payroll is reviewed and payslips are generated, ending with payroll done in one click.">
      <div className="flex h-full flex-col px-4 py-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-ink">November payroll</p>
            <p className="truncate text-[10px] text-ink-soft">248 employees · 3 locations</p>
          </div>
          <span className="demo-press inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-[11px] font-semibold text-white shadow-md">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor"><path d="M4 2.5v11l9-5.5z" /></svg>
            Run payroll
          </span>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
          <span className="demo-grow block h-full w-full rounded-full bg-linear-to-r from-brand to-[#2dd4bf]" />
        </div>

        <ul className="mt-2.5 space-y-1.5">
          {STEPS.map((item) => (
            <li key={item.label} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-1.5 shadow-sm">
              <Tick step={item.step} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-ink">{item.label}</p>
                <p className="truncate text-[10px] text-ink-soft">{item.detail}</p>
              </div>
              <span className={`demo-s${item.step} shrink-0 text-[10px] font-semibold text-brand-dark`}>Done</span>
            </li>
          ))}
        </ul>

        <div className="demo-s6 mt-auto flex items-center gap-3 rounded-xl bg-navy px-3 py-2 text-white shadow-lg">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4" /><path d="M4 6v12a2 2 0 0 0 2 2h14v-4" /><path d="M18 12a2 2 0 0 0 0 4h4v-4z" /></svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold">Payroll done in 1 click</p>
            <p className="truncate text-[10px] text-white/70">Net pay ₹1.24 Cr · 248 payslips · bank file ready</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}
