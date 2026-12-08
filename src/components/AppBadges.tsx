import { APP_LINKS } from '@/lib/site';

// Store marks drawn inline (no image requests). Used only to link to GreenHR's own app listings.
function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden>
      <path fill="#34A853" d="M1.34.92A1.5 1.5 0 0 0 1.23 1.5v21c0 .22.04.42.12.6l11.16-11.09L1.34.92z" />
      <path fill="#FBBC04" d="M22.02 13.3 18.1 15.52l-3.52-3.5 3.55-3.52 3.89 2.2a1.49 1.49 0 0 1 0 2.6z" />
      <path fill="#4285F4" d="m13.54 11 3.26-3.25L3.45.2A1.47 1.47 0 0 0 2.5 0l11.04 11z" />
      <path fill="#EA4335" d="m13.54 13.06-11 10.93c.3.04.61-.02.9-.18l13.33-7.54-3.23-3.21z" />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="currentColor" aria-hidden>
      <path d="M12.15 6.9c-.95 0-2.42-1.08-3.96-1.04-2.04.03-3.91 1.18-4.96 3.01-2.12 3.68-.55 9.1 1.52 12.09 1.01 1.45 2.2 3.09 3.79 3.04 1.52-.07 2.09-.99 3.93-.99 1.83 0 2.35.99 3.96.95 1.64-.03 2.68-1.48 3.68-2.95 1.16-1.69 1.64-3.33 1.66-3.42-.04-.01-3.18-1.22-3.22-4.86-.03-3.04 2.48-4.49 2.6-4.56-1.43-2.09-3.63-2.32-4.39-2.38-2-.15-3.68 1.09-4.61 1.09zm3.38-3.07c.84-1.01 1.4-2.43 1.25-3.83-1.21.05-2.66.8-3.53 1.82-.78.9-1.46 2.34-1.27 3.71 1.34.1 2.71-.69 3.55-1.7z" />
    </svg>
  );
}

const badge = 'group inline-flex h-12 items-center gap-2.5 rounded-xl border border-white/20 bg-black px-3.5 text-white transition hover:-translate-y-0.5 hover:border-white/40 hover:shadow-lg hover:shadow-black/30';

/** "Get it on Google Play" + "Download on the App Store" badges for the GreenHR employee app. */
export function AppBadges({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={APP_LINKS.android} target="_blank" rel="noopener noreferrer" className={badge} data-track="app_android_click" aria-label="Get GreenHR on Google Play">
        <PlayMark />
        <span className="leading-none"><span className="block text-[10px] tracking-wide text-white/70 uppercase">Get it on</span><span className="mt-0.5 block text-base font-semibold">Google Play</span></span>
      </a>
      <a href={APP_LINKS.ios} target="_blank" rel="noopener noreferrer" className={badge} data-track="app_ios_click" aria-label="Download GreenHR on the App Store">
        <AppleMark />
        <span className="leading-none"><span className="block text-[10px] tracking-wide text-white/70">Download on the</span><span className="mt-0.5 block text-base font-semibold">App Store</span></span>
      </a>
    </div>
  );
}
