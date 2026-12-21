'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { FeatureIcon } from '@/components/FeatureIcon';
import type { IconName } from '@/lib/featureTypes';

export type ModuleCardItem = {
  slug: string;
  name: string;
  short: string;
  icon: IconName;
  category: 'attendance' | 'payroll' | 'people';
  highlights: string[];
};

const TABS: { id: 'all' | ModuleCardItem['category']; label: string }[] = [
  { id: 'all', label: 'All modules' },
  { id: 'attendance', label: 'Attendance & Field' },
  { id: 'payroll', label: 'Payroll & Compliance' },
  { id: 'people', label: 'People & Growth' },
];

const CATEGORY_LABEL: Record<ModuleCardItem['category'], string> = {
  attendance: 'Attendance & Field',
  payroll: 'Payroll & Tax',
  people: 'People & Growth',
};

/** Module cards with a category filter. Every card is in the HTML on load ("All" is the default), so all links are crawlable. */
export function ModulesExplorer({ items }: { items: ModuleCardItem[] }) {
  const [tab, setTab] = useState<'all' | ModuleCardItem['category']>('all');
  const visible = tab === 'all' ? items : items.filter((item) => item.category === tab);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter GreenHR modules" className="flex flex-wrap gap-2">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(item.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-brand text-white shadow-md shadow-brand/20'
                    : 'border border-line bg-white text-ink-soft hover:border-brand/40 hover:text-brand-dark'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <Link href="/features" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2">
          Compare all modules <ArrowRight className="h-4 w-4 transition-all" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <Link
            key={item.slug}
            href={`/features/${item.slug}`}
            className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:shadow-xl hover:shadow-navy/5"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                <FeatureIcon name={item.icon} className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-soft ring-1 ring-line">
                {CATEGORY_LABEL[item.category]}
              </span>
            </div>

            <h3 className="mt-4 text-base font-bold text-ink group-hover:text-brand">{item.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.short}</p>

            <ul className="mt-4 space-y-1.5 border-t border-line/70 pt-3.5 text-xs text-ink">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
                  <span className="truncate">{point}</span>
                </li>
              ))}
            </ul>

            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-brand">
              Explore module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
