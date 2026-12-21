'use client';

import { useState } from 'react';

export type ShowcasePanel = { id: string; label: string; icon: React.ReactNode; content: React.ReactNode };

/** Tabs whose panels are all in the HTML (hidden with CSS), so search engines read every panel. */
export function Showcase({ panels, dark = false }: { panels: ShowcasePanel[]; dark?: boolean }) {
  const [active, setActive] = useState(panels[0]?.id);
  return (
    <div>
      <div role="tablist" aria-label="GreenHR modules" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {panels.map((panel) => {
          const selected = panel.id === active;
          const tabStyle = dark
            ? selected
              ? 'border-teal-400 bg-brand text-white shadow-lg shadow-brand/30'
              : 'border-white/15 bg-white/5 text-white/75 hover:border-teal-300/50 hover:bg-white/10 hover:text-white'
            : selected
              ? 'border-brand bg-brand text-white shadow-lg shadow-brand/25'
              : 'border-line bg-white text-ink-soft hover:border-brand hover:text-brand';
          return (
            <button key={panel.id} role="tab" id={`tab-${panel.id}`} aria-selected={selected} aria-controls={`panel-${panel.id}`} onClick={() => setActive(panel.id)}
              className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${tabStyle}`}>
              {panel.icon}{panel.label}
            </button>
          );
        })}
      </div>
      {panels.map((panel) => (
        <div key={panel.id} role="tabpanel" id={`panel-${panel.id}`} aria-labelledby={`tab-${panel.id}`} hidden={panel.id !== active} className="mt-10">
          {panel.content}
        </div>
      ))}
    </div>
  );
}
