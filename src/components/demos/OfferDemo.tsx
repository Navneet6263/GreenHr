import { Frame } from './Frame';

const CTC = [
  { label: 'Basic', value: '₹40,000', step: 4 },
  { label: 'HRA', value: '₹20,000', step: 4 },
  { label: 'Special allowance', value: '₹16,000', step: 5 },
  { label: 'Annual CTC', value: '₹9,60,000', step: 6, total: true },
];

/** An offer letter assembles line by line, then gets stamped as generated and sent. */
export function OfferDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Offer letter" className={className}
      caption="An offer letter builds itself: company header, candidate name, a short paragraph and a monthly salary table with annual CTC of 9.6 lakh rupees, then a stamp reads offer letter generated and sent to candidate.">
      <div className="flex h-full items-center justify-center bg-canvas px-4 py-3.5">
        <div className="relative flex h-full w-full max-w-[300px] flex-col rounded-lg border border-line bg-white px-4 py-3 shadow-[0_12px_30px_-12px_rgb(10_31_68/0.3)]">
          <div className="demo-s1 flex items-center justify-between border-b border-line pb-1.5">
            <span className="flex items-center gap-1.5">
              <span className="grid h-5 w-5 place-items-center rounded bg-brand text-[9px] font-bold text-white">Y</span>
              <span className="text-[10px] font-semibold text-ink">Your Company Pvt. Ltd.</span>
            </span>
            <span className="text-[9px] text-ink-soft">1 Dec 2026</span>
          </div>
          <p className="demo-s2 mt-2 text-[11px] font-semibold text-ink">Offer of employment</p>
          <p className="demo-s2 mt-0.5 text-[10px] text-ink">Dear Neha Sharma,</p>
          <div className="demo-s3 mt-1.5 space-y-1">
            <span className="block h-1.5 w-full rounded bg-line" />
            <span className="block h-1.5 w-[78%] rounded bg-line" />
          </div>
          <p className="demo-s4 mt-2 text-[9px] font-semibold uppercase tracking-wider text-ink-soft">Salary (monthly)</p>
          <dl className="mt-1 overflow-hidden rounded-md border border-line text-[10px]">
            {CTC.map((row) => (
              <div key={row.label} className={`demo-s${row.step} flex justify-between px-2 py-[3px] ${row.total ? 'bg-brand-soft font-semibold text-brand-dark' : 'border-b border-line text-ink'}`}>
                <dt>{row.label}</dt><dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
            <span className="demo-s6 shrink-0">
              <span className="block font-serif text-sm italic leading-none text-navy">R. Mehta</span>
              <span className="mt-1 block border-t border-line pt-0.5 text-[9px] text-ink-soft">HR Manager</span>
            </span>
            <span className="demo-stamp -rotate-6 rounded-lg border-2 border-brand bg-white/95 px-2 py-1 text-center text-[8.5px] font-bold uppercase leading-tight tracking-wide text-brand shadow-md">
              Offer letter generated<br /><span className="font-semibold normal-case tracking-normal text-brand-dark">Sent to candidate ✓</span>
            </span>
          </div>
        </div>
      </div>
    </Frame>
  );
}
