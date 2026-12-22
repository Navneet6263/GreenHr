import { Pause, Play } from 'lucide-react';
import { SITE_URL } from '@/lib/site';
import { toggleLinkAction } from './actions';

// Bits shared by the short links list and the per-link report.

export const SHORT_BASE = `${SITE_URL}/go/`;
export const plainUrl = (url: string) => url.replace(/^https?:\/\//, '');

export function ToggleButton({ linkId, active }: { linkId: number; active: boolean }) {
  return (
    <form action={toggleLinkAction}>
      <input type="hidden" name="linkId" value={linkId} />
      <input type="hidden" name="active" value={active ? '0' : '1'} />
      <button type="submit" className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-ink hover:border-brand hover:text-brand"
        title={active ? 'Stop this link: people who open it see "link not active"' : 'Start this link again'}>
        {active ? <><Pause className="h-3 w-3" aria-hidden />Pause</> : <><Play className="h-3 w-3" aria-hidden />Resume</>}
      </button>
    </form>
  );
}
