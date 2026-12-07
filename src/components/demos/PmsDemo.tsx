import { Frame } from './Frame';

// Weighted ratings: 5×30% + 4×30% + 4×20% + 4×20% = 4.3
const KPIS = [
  { name: 'Sales target', weight: '30%', stars: 5, step: 1 },
  { name: 'Customer rating', weight: '30%', stars: 4, step: 2 },
  { name: 'On-time delivery', weight: '20%', stars: 4, step: 3 },
  { name: 'Team collaboration', weight: '20%', stars: 4, step: 4 },
];

const Star = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 20 20" className={`h-3 w-3 ${filled ? 'text-amber-400' : 'text-line'}`} fill="currentColor"><path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" /></svg>
);

/** Manager rates monthly KPIs one by one; the weighted score ring fills. */
export function PmsDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Performance" className={className}
      caption="A manager rates an employee's four monthly KPIs with stars, one after another, and the weighted score ring fills to 4.3 out of 5, rated by the manager for November.">
      <div className="flex h-full flex-col gap-2.5 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand-dark">NS</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-ink">Neha S. · Sales executive</p>
            <p className="truncate text-[10px] text-ink-soft">Monthly KPI review · November</p>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 gap-3">
          <ul className="min-w-0 flex-1 space-y-1.5">
            {KPIS.map((kpi) => (
              <li key={kpi.name} className="rounded-xl border border-line bg-white px-2.5 py-1.5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[11px] font-medium text-ink">{kpi.name}</p>
                  <span className="shrink-0 text-[9px] text-ink-soft">{kpi.weight}</span>
                </div>
                <div className="relative mt-0.5 flex h-3 gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} filled={false} />)}
                  <span className={`demo-s${kpi.step} absolute inset-0 flex gap-0.5`}>
                    {[1, 2, 3, 4, 5].map((n) => <Star key={n} filled={n <= kpi.stars} />)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex w-[104px] shrink-0 flex-col items-center justify-center rounded-xl border border-line bg-white p-2 shadow-sm">
            <div className="relative h-20 w-20">
              <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90">
                <circle cx="36" cy="36" r="30" fill="none" stroke="#e2e8f0" strokeWidth="7" />
                <circle className="demo-ring" pathLength={100} cx="36" cy="36" r="30" fill="none" stroke="#0c605d" strokeWidth="7" strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 grid place-items-center">
                <span className="text-center leading-none">
                  <span className="demo-s5 block text-lg font-bold text-ink">4.3</span>
                  <span className="text-[9px] text-ink-soft">out of 5</span>
                </span>
              </span>
            </div>
            <p className="mt-2 text-center text-[9px] leading-tight text-ink-soft">Weighted KPI score</p>
          </div>
        </div>

        <div className="demo-s6 flex items-center justify-between gap-2 rounded-xl bg-navy px-3 py-2 text-white shadow-lg">
          <p className="truncate text-[11px] font-semibold">Rated by manager · November</p>
          <span className="shrink-0 rounded-full bg-[#2dd4bf]/20 px-2 py-0.5 text-[9px] font-semibold text-[#5eead4]">Submitted</span>
        </div>
      </div>
    </Frame>
  );
}
