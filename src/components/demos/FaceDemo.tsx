import { Frame, Tick } from './Frame';

const ROWS = [
  { name: 'Rahul K.', time: '08:55', status: 'Present', tone: 'bg-brand-soft text-brand-dark' },
  { name: 'Anita M.', time: '09:41', status: 'Late', tone: 'bg-amber-50 text-amber-700' },
  { name: 'Vikram R.', time: '—', status: 'On leave', tone: 'bg-sky-50 text-sky-700' },
];

/** Face scan on the phone → attendance marked → the manager's daily report updates. */
export function FaceDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Face attendance" className={className}
      caption="An employee scans their face on the GreenHR app, attendance is marked at 09:02 inside the office geo-fence, and the manager's daily attendance report updates to Present.">
      <div className="flex h-full flex-col gap-3 p-4">
        <div className="flex min-h-0 flex-1 gap-3">
          {/* Phone */}
          <div className="relative w-[124px] shrink-0 rounded-[22px] border-[5px] border-navy bg-navy shadow-lg">
            <div className="relative h-full overflow-hidden rounded-[16px] bg-linear-to-b from-[#12305f] to-navy">
              <div className="absolute left-1/2 top-1.5 h-1 w-8 -translate-x-1/2 rounded-full bg-white/20" />
              <p className="mt-4 text-center text-[9px] font-medium uppercase tracking-wider text-white/60">Punch in</p>
              <div className="relative mx-auto mt-2 h-[112px] w-[92px]">
                <svg viewBox="0 0 92 112" className="absolute inset-0 h-full w-full">
                  <circle cx="46" cy="44" r="22" fill="#cbd5e1" />
                  <path d="M10 112c2-22 17-34 36-34s34 12 36 34z" fill="#94a3b8" />
                </svg>
                {['left-0 top-0 border-l-2 border-t-2 rounded-tl-lg', 'right-0 top-0 border-r-2 border-t-2 rounded-tr-lg', 'left-0 bottom-0 border-l-2 border-b-2 rounded-bl-lg', 'right-0 bottom-0 border-r-2 border-b-2 rounded-br-lg'].map((pos) => (
                  <span key={pos} className={`absolute h-4 w-4 border-[#2dd4bf] ${pos}`} />
                ))}
                <span className="demo-scan absolute inset-x-1 h-0.5 rounded-full bg-[#2dd4bf] shadow-[0_0_12px_2px_rgb(52_211_153/0.8)]" />
                <span className="demo-s3 absolute inset-0 grid place-items-center">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-brand/30">
                    <svg viewBox="0 0 16 16" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg>
                  </span>
                </span>
              </div>
              <div className="relative mx-2 mt-3 h-9">
                <p className="demo-h3 absolute inset-0 text-center text-[10px] text-white/70">Scanning face…</p>
                <div className="demo-s3 absolute inset-0 text-center">
                  <p className="text-[10px] font-semibold text-[#2dd4bf]">Face verified</p>
                  <p className="text-[10px] text-white/80">09:02 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Manager report */}
          <div className="min-w-0 flex-1 rounded-xl border border-line bg-white p-3 shadow-sm">
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-[11px] font-semibold text-ink">Today’s attendance</p>
              <p className="shrink-0 text-[9px] text-ink-soft">Manager view</p>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
              {[['Present', '41', '42', 'text-brand-dark'], ['Late', '3', '3', 'text-amber-600'], ['Not in', '5', '4', 'text-ink-soft']].map(([label, before, after, tone]) => (
                <div key={label} className="rounded-lg bg-canvas py-1.5">
                  <p className={`relative h-4 text-sm font-bold ${tone}`}>
                    {before === after ? before : <><span className="demo-h4 absolute inset-0">{before}</span><span className="demo-s4 absolute inset-0">{after}</span></>}
                  </p>
                  <p className="text-[9px] text-ink-soft">{label}</p>
                </div>
              ))}
            </div>
            <ul className="mt-2 space-y-1 text-[10px]">
              <li className="relative flex items-center justify-between rounded-md px-1.5 py-1">
                <span className="demo-s4 absolute inset-0 rounded-md bg-brand-soft ring-1 ring-brand/30" />
                <span className="relative font-semibold text-ink">Priya S.</span>
                <span className="relative h-4 w-[74px]">
                  <span className="demo-h4 absolute right-0 rounded-full bg-canvas px-1.5 py-0.5 text-ink-soft">Not in</span>
                  <span className="demo-s4 absolute right-0 whitespace-nowrap rounded-full bg-brand px-1.5 py-0.5 font-medium text-white">Present 09:02</span>
                </span>
              </li>
              {ROWS.map((row) => (
                <li key={row.name} className="flex items-center justify-between px-1.5 py-1">
                  <span className="text-ink">{row.name}</span>
                  <span className={`whitespace-nowrap rounded-full px-1.5 py-0.5 ${row.tone}`}>{row.status}{row.time !== '—' && ` ${row.time}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Result bar */}
        <div className="flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 shadow-sm">
          <Tick step={4} />
          <p className="relative min-w-0 flex-1 text-[11px] leading-tight">
            <span className="demo-h4 absolute inset-0 text-ink-soft">Waiting for face scan…</span>
            <span className="demo-s4 block font-medium text-ink">Attendance marked · 09:02 AM · Face verified · <span className="text-brand-dark">Inside office geo-fence</span></span>
          </p>
        </div>
      </div>
    </Frame>
  );
}
