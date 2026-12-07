import type { ReactNode } from 'react';

/** App-window chrome shared by every demo. Fixed height, so the page never shifts while it animates. */
export function Frame({ title, caption, children, className = '' }: { title: string; caption: string; children: ReactNode; className?: string }) {
  return (
    // contain: inline-size → the demo never forces its grid/flex parent wider than the space it is given.
    <figure className={`relative w-full min-w-0 [contain:inline-size] ${className}`}>
      <figcaption className="sr-only">{caption}</figcaption>
      <div aria-hidden="true" className="relative h-[360px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-20px_rgb(10_31_68/0.25)] ring-1 ring-black/[0.03]">
        <div className="flex h-10 items-center gap-2 border-b border-line bg-canvas/90 px-4">
          <span className="flex shrink-0 gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="ml-2 truncate text-[11px] font-medium text-ink-soft">{title}</span>
          <span className="ml-auto shrink-0 rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-brand-dark">Sample data</span>
        </div>
        <div className="relative h-[calc(100%-2.5rem)] bg-linear-to-br from-white via-white to-brand-soft/60">{children}</div>
      </div>
    </figure>
  );
}

/** Pending circle that turns into a green tick at the given step (1–8). */
export function Tick({ step }: { step: number }) {
  return (
    <span className="relative inline-grid h-4 w-4 shrink-0 place-items-center">
      <span className={`demo-h${step} absolute inset-0 rounded-full border-2 border-line border-t-brand`} />
      <span className={`demo-s${step} absolute inset-0 grid place-items-center rounded-full bg-brand text-white`}>
        <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg>
      </span>
    </span>
  );
}
