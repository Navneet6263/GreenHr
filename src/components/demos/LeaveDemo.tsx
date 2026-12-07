import { Frame } from './Frame';

/** Leave balances: monthly auto-credit ticks Earned leave up, carry-forward fills, a custom leave type is added. */
export function LeaveDemo({ className }: { className?: string }) {
  return (
    <Frame title="GreenHR · Leave" className={className}
      caption="Leave balances for casual, sick and earned leave. On 1 December, 1.5 days of earned leave are auto-credited, the carry-forward bar shows 12 of 30 days, and a custom Comp off leave type is added.">
      <div className="flex h-full flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-ink">My leave balance</p>
          <span className="demo-s2 inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white shadow-md">+1.5 auto-credited · 1 Dec</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[['Casual', '4', null, 'bg-sky-50 text-sky-700'], ['Sick', '6', null, 'bg-rose-50 text-rose-700']].map(([name, days, , tone]) => (
            <div key={name} className="rounded-xl border border-line bg-white p-2.5 shadow-sm">
              <p className={`inline-block rounded-md px-1.5 py-0.5 text-[9px] font-semibold ${tone}`}>{name}</p>
              <p className="mt-2 text-lg font-bold text-ink">{days}</p>
              <p className="text-[9px] text-ink-soft">days left</p>
            </div>
          ))}
          <div className="relative rounded-xl border border-brand/40 bg-white p-2.5 shadow-sm">
            <span className="demo-s3 absolute inset-0 rounded-xl ring-2 ring-brand/40" />
            <p className="inline-block rounded-md bg-brand-soft px-1.5 py-0.5 text-[9px] font-semibold text-brand-dark">Earned</p>
            <p className="relative mt-2 h-7 text-lg font-bold text-ink">
              <span className="demo-h3 absolute inset-0">10.5</span>
              <span className="demo-s3 absolute inset-0 text-brand-dark">12</span>
            </p>
            <p className="text-[9px] text-ink-soft">days left</p>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-white p-3 shadow-sm">
          <div className="flex justify-between text-[10px]">
            <span className="font-medium text-ink">Carry forward to 2027</span>
            <span className="text-ink-soft">12 of 30 days</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
            <span className="demo-grow block h-full w-[40%] rounded-full bg-brand" />
          </div>
          <p className="mt-2 text-[9px] text-ink-soft">Policy: Earned 1.5 days/month · carry up to 30 · rest encashed</p>
        </div>

        <div className="demo-s5 flex items-center gap-2.5 rounded-xl border border-dashed border-brand/50 bg-brand-soft/60 px-3 py-2">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-sm font-bold text-brand">+</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">Comp off · 2 days</p>
            <p className="truncate text-[10px] text-ink-soft">Custom leave type · granted by manager</p>
          </div>
          <span className="shrink-0 rounded-full bg-navy px-1.5 py-0.5 text-[9px] font-semibold text-white">New</span>
        </div>
      </div>
    </Frame>
  );
}
