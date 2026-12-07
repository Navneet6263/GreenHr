'use client';

import Script from 'next/script';
import { useEffect } from 'react';

type Gtag = (...args: unknown[]) => void;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const FIRST_TOUCH = 'greenhr:first-touch';

/** Sends a GA4 event if analytics is loaded; safe to call anywhere. */
export function track(event: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag('event', event, params);
}

/** Landing page, referrer and UTM tags from the first page of this visit (sent with the lead). */
export function firstTouch(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem(FIRST_TOUCH) ?? '{}'); } catch { return {}; }
}

function rememberFirstTouch() {
  try {
    if (sessionStorage.getItem(FIRST_TOUCH)) return;
    const params = new URLSearchParams(location.search);
    const data: Record<string, string> = { landingPage: location.pathname + location.search, referrer: document.referrer };
    for (const [param, key] of [['utm_source', 'utmSource'], ['utm_medium', 'utmMedium'], ['utm_campaign', 'utmCampaign'], ['utm_term', 'utmTerm'], ['utm_content', 'utmContent']]) {
      const value = params.get(param);
      if (value) data[key] = value;
    }
    sessionStorage.setItem(FIRST_TOUCH, JSON.stringify(data));
  } catch { /* storage blocked: attribution is optional */ }
}

/** GA4 (only when NEXT_PUBLIC_GA_ID is set) + click events for any element with data-track="event_name". */
export function Analytics() {
  useEffect(() => {
    rememberFirstTouch();
    if (!GA_ID) return;
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('[data-track]');
      if (target) track(target.dataset.track!, { page_path: location.pathname, link_text: target.textContent?.trim() });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
