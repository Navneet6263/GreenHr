import { ListTree } from 'lucide-react';

/** "On this page" links to the sections of a long guide. Google often shows these as "Jump to" links in results. */
export function JumpLinks({ items, label = 'On this page' }: { items: { id: string; label: string }[]; label?: string }) {
  return (
    <nav aria-label={label} className="border-b border-line bg-white">
      <div className="wrap flex items-center gap-3 overflow-x-auto py-3 text-sm">
        <span className="flex shrink-0 items-center gap-1.5 font-semibold text-ink"><ListTree className="h-4 w-4 text-brand" aria-hidden />{label}</span>
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="shrink-0 rounded-full border border-line px-3 py-1 text-ink-soft transition hover:border-brand hover:text-brand">{item.label}</a>
        ))}
      </div>
    </nav>
  );
}
