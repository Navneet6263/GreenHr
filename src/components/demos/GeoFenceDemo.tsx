import { Frame } from './Frame';

const grid = 'bg-[linear-gradient(#e8eef5_1px,transparent_1px),linear-gradient(90deg,#e8eef5_1px,transparent_1px)] bg-[size:22px_22px]';

/** An employee's pin moves into the office geo-fence and punching is allowed. */
export function GeoFenceDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Geo-fencing" className={className}
      caption="A map shows a circular geo-fence around the office. The employee's location pin moves from outside into the fence, and the status changes from punch blocked to punch allowed.">
      <div className={`absolute inset-0 bg-[#f4f7fb] ${grid}`}>
        {/* Roads and a park */}
        <span className="absolute left-0 right-0 top-[58%] h-3 bg-white shadow-[0_0_0_1px_#e2e8f0]" />
        <span className="absolute bottom-0 top-0 left-[30%] w-3 bg-white shadow-[0_0_0_1px_#e2e8f0]" />
        <span className="absolute -left-10 top-[22%] h-2.5 w-[140%] -rotate-12 bg-white shadow-[0_0_0_1px_#e2e8f0]" />
        <span className="absolute right-[6%] top-[66%] h-16 w-24 rounded-2xl bg-[#dcf5e8]" />
        <span className="absolute left-[6%] top-[8%] h-10 w-16 rounded-xl bg-[#e6eefb]" />

        {/* Fence around the office */}
        <div className="absolute left-[62%] top-[46%] h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2">
          <span className="demo-pulse absolute inset-0 rounded-full border-2 border-brand/50" />
          <span className="absolute inset-0 rounded-full border-2 border-dashed border-brand bg-brand/10" />
          <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-white shadow-md">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V5l8-3 8 3v16" /><path d="M9 21v-4h6v4M9 9h.01M15 9h.01M9 13h.01M15 13h.01" /></svg>
            </span>
            <span className="mt-1 rounded bg-white/90 px-1.5 text-[9px] font-semibold text-navy shadow-sm">Office</span>
          </span>
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-medium text-brand-dark">radius 200 m</span>
          {/* Employee pin: ends inside the fence */}
          <span className="demo-pin absolute left-[18%] top-[18%]">
            <span className="relative grid h-9 w-9 place-items-center">
              <span className="absolute bottom-0 h-1.5 w-4 rounded-full bg-navy/20 blur-[1px]" />
              <svg viewBox="0 0 24 32" className="relative -mt-2 h-9 w-7 drop-shadow"><path d="M12 31s10-11.6 10-19A10 10 0 0 0 2 12c0 7.4 10 19 10 19z" fill="#0a1f44" /><circle cx="12" cy="12" r="5.5" fill="#fff" /><circle cx="12" cy="12" r="3" fill="#0c605d" /></svg>
            </span>
          </span>
        </div>

        {/* Status chip */}
        <div className="absolute left-3 top-3 h-7 w-[230px] max-w-[calc(100%-1.5rem)]">
          <span className="demo-h4 absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-red-600 shadow-md ring-1 ring-red-100">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />Outside geo-fence · Punch blocked
          </span>
          <span className="demo-s4 absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-brand-dark shadow-md ring-1 ring-brand/20">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />Inside · Punch allowed
          </span>
        </div>

        {/* Bottom card */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-xl border border-line bg-white/95 p-3 shadow-lg backdrop-blur">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand-dark">AK</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">Amit Kumar · Site engineer</p>
            <p className="truncate text-[10px] text-ink-soft">Geo-fence: Head office · auto-checked on punch</p>
          </div>
          <span className="relative h-7 w-[78px] shrink-0">
            <span className="demo-h5 absolute inset-0 grid place-items-center rounded-lg bg-canvas text-[10px] font-semibold text-ink-soft">Punch in</span>
            <span className="demo-s5 absolute inset-0 grid place-items-center rounded-lg bg-brand text-[10px] font-semibold text-white shadow-md">Punched ✓</span>
          </span>
        </div>
      </div>
    </Frame>
  );
}
