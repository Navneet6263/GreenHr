'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { Term } from '@/lib/glossary';

const letterOf = (term: Term) => term.term.replace(/^\d+% /, '').charAt(0).toUpperCase();

/** All terms are in the HTML (for search engines); the box only filters them in the browser. */
export function GlossaryList({ terms }: { terms: Term[] }) {
  const [query, setQuery] = useState('');
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? terms.filter((t) => `${t.term} ${t.aka ?? ''} ${t.text}`.toLowerCase().includes(q)) : terms;
  }, [query, terms]);
  const letters = [...new Set(terms.map(letterOf))];

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <label className="relative block">
          <span className="sr-only">Search the glossary</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a term" className="w-full rounded-xl border border-line bg-white py-2.5 pr-3 pl-9 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10" />
        </label>
        <nav aria-label="Jump to letter" className="mt-4 flex flex-wrap gap-1.5">
          {letters.map((letter) => (
            <a key={letter} href={`#letter-${letter}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-xs font-semibold text-ink-soft transition hover:border-brand hover:text-brand">{letter}</a>
          ))}
        </nav>
        <p className="mt-4 text-xs text-ink-soft">{shown.length} of {terms.length} terms</p>
      </aside>

      <dl className="space-y-3">
        {shown.length === 0 && <p className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-sm text-ink-soft">No term matches “{query}”.</p>}
        {shown.map((term, index) => {
          const letter = letterOf(term);
          const firstOfLetter = !query && (index === 0 || letterOf(shown[index - 1]) !== letter);
          return (
            <div key={term.id}>
              {firstOfLetter && <p id={`letter-${letter}`} className="scroll-mt-24 pt-4 pb-2 text-xs font-bold tracking-widest text-brand uppercase">{letter}</p>}
              <div id={term.id} className="reveal scroll-mt-24 rounded-2xl border border-line bg-white p-5 target:border-brand target:ring-4 target:ring-brand/10">
                <dt className="font-semibold text-ink">{term.term}{term.aka && <span className="font-normal text-ink-soft"> · {term.aka}</span>}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{term.text}</dd>
                {term.link && <dd className="mt-3"><Link href={term.link.href} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2">{term.link.label}<ArrowRight className="h-3.5 w-3.5 transition-all" aria-hidden /></Link></dd>}
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
