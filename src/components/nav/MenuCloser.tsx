'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Wraps the CSS-only mega menu. The panels open on hover / focus; after a link is clicked the page changes under the
 * cursor, so the panel would stay open. Clicking a link blurs it and hides the panels until the mouse leaves the menu.
 */
export function MenuCloser({ children, className }: { children: React.ReactNode; className?: string }) {
  const [closed, setClosed] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Any navigation (link, back button) closes whatever is open.
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    if (active && ref.current?.contains(active)) active.blur();
  }, [pathname]);

  return (
    <nav ref={ref} aria-label="Main" data-closed={closed || undefined} className={className}
      onClickCapture={(event) => {
        const link = (event.target as HTMLElement).closest('a');
        if (!link) return;
        link.blur();
        setClosed(true);
      }}
      onMouseLeave={() => setClosed(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { (document.activeElement as HTMLElement | null)?.blur(); setClosed(true); }
        else setClosed(false);
      }}>
      {children}
    </nav>
  );
}
