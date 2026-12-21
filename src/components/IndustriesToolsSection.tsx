'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Check, HeartPulse, Landmark, PiggyBank, Receipt, Wallet } from 'lucide-react';
import { IndustryIcon } from '@/components/IndustryIcon';

export type IndustryPreviewItem = {
  slug: string;
  name: string;
  needs: string[];
  moduleNames: string[];
};

export type ToolPreviewItem = {
  slug: string;
  name: string;
  short: string;
};

const TOOL_ICON: Record<string, React.ReactNode> = {
  'salary-calculator': <Wallet className="h-4 w-4" aria-hidden />,
  'pf-calculator': <PiggyBank className="h-4 w-4" aria-hidden />,
  'gratuity-calculator': <Landmark className="h-4 w-4" aria-hidden />,
  'esi-calculator': <HeartPulse className="h-4 w-4" aria-hidden />,
};

/** Industry picker with a preview of the chosen industry, next to the free calculators. Every industry page is linked in the list below the picker. */
export function IndustriesToolsSection({
  industries,
  tools,
}: {
  industries: IndustryPreviewItem[];
  tools: ToolPreviewItem[];
}) {
  const [selectedSlug, setSelectedSlug] = useState(industries[0]?.slug ?? 'manufacturing');
  const active = industries.find((item) => item.slug === selectedSlug) ?? industries[0];

  return (
    <section className="cv-auto bg-canvas py-20">
      <div className="wrap grid gap-6 lg:grid-cols-2">
        {/* Left: Interactive Industry Switcher */}
        <div className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="eyebrow">Built by industry</p>
            <Link href="/hrms-for" className="text-xs font-semibold text-brand hover:underline">
              All industries →
            </Link>
          </div>
          <h2 className="h2 mt-2">HRMS for your industry</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            Select your sector to see how GreenHR handles your shifts, field teams and compliance.
          </p>

          {/* Interactive sector tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {industries.map((item) => {
              const isSelected = item.slug === active?.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedSlug(item.slug)}
                  aria-pressed={isSelected}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-brand bg-brand text-white shadow-sm'
                      : 'border-line bg-canvas text-ink-soft hover:border-brand/40 hover:text-brand-dark'
                  }`}
                >
                  <IndustryIcon slug={item.slug} className="h-3.5 w-3.5" />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Live preview panel for selected industry */}
          {active && (
            <div className="mt-5 flex flex-1 flex-col justify-between rounded-2xl border border-brand/20 bg-linear-to-br from-[#eff8f7] via-white to-white p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-ink">HRMS for {active.name}</h3>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark ring-1 ring-brand/20">
                    Tailored setup
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2">
                  {active.needs.map((need) => (
                    <li key={need} className="flex items-start gap-2 text-xs text-ink sm:text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {active.moduleNames.map((name) => (
                    <span key={name} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-brand-dark ring-1 ring-line">
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/hrms-for/${active.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5"
              >
                Explore HRMS for {active.name} <ArrowRight className="h-4 w-4 transition-all" aria-hidden />
              </Link>
            </div>
          )}

          {/* Direct links to every industry page */}
          <nav aria-label="All industry HRMS pages" className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-line/70 pt-3 text-[11px] text-ink-soft">
            {industries.map((item) => (
              <Link key={item.slug} href={`/hrms-for/${item.slug}`} className="hover:text-brand hover:underline">
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Free Payroll Calculators & HR Tools */}
        <div className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="eyebrow">Free HR tools</p>
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">
              ₹0 · No sign-up
            </span>
          </div>
          <h2 className="h2 mt-2">Free payroll calculators</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            Updated for the latest tax year and the new labour codes. Runs in your browser.
          </p>

          <div className="mt-5 grid flex-1 gap-3 sm:grid-cols-2">
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas/70 p-4 transition hover:-translate-y-0.5 hover:border-brand/45 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                      {TOOL_ICON[tool.slug] ?? <Calculator className="h-4 w-4" aria-hidden />}
                    </span>
                    <ArrowRight className="h-4 w-4 text-ink-soft transition group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-ink group-hover:text-brand">{tool.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{tool.short}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-canvas px-4 py-3 text-xs">
            <div className="flex items-center gap-2 font-medium text-ink">
              <Receipt className="h-4 w-4 text-brand" aria-hidden />
              <span>Also free: Professional tax by state, Income tax, HRA &amp; Payslip generator</span>
            </div>
            <Link href="/tools" className="font-semibold text-brand hover:underline">
              All free tools →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
