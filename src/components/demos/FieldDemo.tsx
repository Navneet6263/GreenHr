import { Frame } from './Frame';

const grid = 'bg-[linear-gradient(#e8eef5_1px,transparent_1px),linear-gradient(90deg,#e8eef5_1px,transparent_1px)] bg-[size:22px_22px]';

// Visit pins along the route (viewBox 320 × 260), each appearing at its step.
const VISITS = [
  { x: 28, y: 222, label: 'Start · 09:10', step: 1, start: true },
  { x: 118, y: 128, label: 'Client 1 · 10:05', step: 3 },
  { x: 214, y: 168, label: 'Client 2 · 11:40', step: 5 },
  { x: 292, y: 52, label: 'Client 3 · 13:15', step: 7 },
];

/** A field employee's route draws on the map while visits pop in with timestamps. */
export function FieldDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Field tracking" className={className}
      caption="A field employee's route is drawn on a map through four geo-tagged visits with timestamps, and a live card shows 4 visits and 18.6 km travelled.">
      <div className={`absolute inset-0 bg-[#f4f7fb] ${grid}`}>
        <svg viewBox="0 0 320 260" preserveAspectRatio="xMidYMid meet" className="absolute inset-x-2 bottom-2 top-12 h-[calc(100%-3.5rem)] w-[calc(100%-1rem)]">
          {/* Streets */}
          <path d="M0 200 H320 M0 96 H320 M80 0 V260 M250 0 V260" stroke="#fff" strokeWidth="9" />
          <path d="M0 200 H320 M0 96 H320 M80 0 V260 M250 0 V260" stroke="#e2e8f0" strokeWidth="1" />
          {/* Route: faint full path + animated draw on top */}
          <path d="M28 222 C 70 200, 70 140, 118 128 S 190 190, 214 168 S 270 70, 292 52" fill="none" stroke="#0c605d" strokeOpacity=".15" strokeWidth="6" strokeLinecap="round" />
          <path className="demo-draw" pathLength={1} d="M28 222 C 70 200, 70 140, 118 128 S 190 190, 214 168 S 270 70, 292 52" fill="none" stroke="#0c605d" strokeWidth="3.5" strokeLinecap="round" />
          {VISITS.map((visit) => (
            <g key={visit.label} className={`demo-s${visit.step}`}>
              <circle cx={visit.x} cy={visit.y} r="9" fill={visit.start ? '#0a1f44' : '#0c605d'} fillOpacity=".18" />
              <circle cx={visit.x} cy={visit.y} r="5" fill={visit.start ? '#0a1f44' : '#0c605d'} stroke="#fff" strokeWidth="2" />
              <g transform={`translate(${Math.min(visit.x + 10, 232)} ${visit.y - 22})`}>
                <rect width="78" height="17" rx="5" fill="#fff" stroke="#e2e8f0" />
                <text x="6" y="11.5" fontSize="8.5" fontWeight="600" fill="#0f172a">{visit.label}</text>
              </g>
            </g>
          ))}
        </svg>

        {/* Live card */}
        <div className="absolute left-3 right-3 top-3 flex items-center gap-2.5 rounded-xl border border-line bg-white/95 px-3 py-2 shadow-md backdrop-blur">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-[10px] font-bold text-white">AR</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">Arjun R. · Field sales</p>
            <p className="truncate text-[10px] text-ink-soft">Visits 4 · 18.6 km · Route geo-tagged</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            Live
          </span>
        </div>
      </div>
    </Frame>
  );
}
