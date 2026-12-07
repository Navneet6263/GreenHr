'use client';

export function NumberField({ label, value, onChange, step = 1000, min = 0, suffix }: { label: string; value: number; onChange: (value: number) => void; step?: number; min?: number; suffix?: string }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-ink">{label}</span>
      <span className="mt-1 flex items-center rounded-lg border border-line bg-white focus-within:border-brand">
        <input type="number" inputMode="numeric" min={min} step={step} value={Number.isFinite(value) ? value : ''}
          onChange={(event) => onChange(Math.max(min, Number(event.target.value) || 0))} className="w-full rounded-lg px-3 py-2 outline-none" />
        {suffix && <span className="shrink-0 whitespace-nowrap pr-3 text-xs text-ink-soft">{suffix}</span>}
      </span>
    </label>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-ink">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[#0c605d]" />
      {label}
    </label>
  );
}

export function ResultRows({ rows, total }: { rows: [string, string][]; total: [string, string] }) {
  return (
    <div className="rounded-xl border border-line bg-white">
      <dl className="divide-y divide-line text-sm">
        {rows.map(([label, value]) => <div key={label} className="flex justify-between px-4 py-3"><dt className="text-ink-soft">{label}</dt><dd className="font-medium text-ink">{value}</dd></div>)}
      </dl>
      <div className="flex items-center justify-between rounded-b-xl bg-brand-soft px-4 py-4">
        <span className="font-semibold text-ink">{total[0]}</span><span className="text-xl font-bold text-brand-dark">{total[1]}</span>
      </div>
    </div>
  );
}
