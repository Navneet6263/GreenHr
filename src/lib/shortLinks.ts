import { createHash, randomInt } from 'node:crypto';

// Short links: www.greenhr.in/go/<slug> sends the visitor to a longer URL and the click is counted.
// Pure helpers only (no database), so node src/lib/shortLinks.test.ts can run them.

export const SLUG_MAX = 40;
const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;
const OWN_HOSTS = new Set(['greenhr.in', 'www.greenhr.in']);

/** "Payroll LinkedIn Dec" -> "payroll-linkedin-dec". Empty when nothing usable is left. */
export function cleanSlug(raw: string): string {
  return raw.trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '').slice(0, SLUG_MAX).replace(/-+$/, '');
}

export const validSlug = (slug: string) => SLUG_RE.test(slug);

// No 0/o, 1/l/i, so a slug read aloud or off a printout is typed right.
const SLUG_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';
export const randomSlug = (length = 6) => Array.from({ length }, () => SLUG_CHARS[randomInt(SLUG_CHARS.length)]).join('');

/** is.gd names: 5-30 characters, a-z 0-9 and _ only. Null when the slug is too short to use (is.gd then picks one). */
export function isgdAlias(slug: string): string | null {
  const alias = slug.replace(/-/g, '_').slice(0, 30).replace(/_+$/, '');
  return alias.length >= 5 ? alias : null;
}

export type UtmTags = { source?: string; medium?: string; campaign?: string };

/** Checks the destination and adds any UTM tags that are filled in and not already on the URL. */
export function buildTarget(raw: string, utm: UtmTags = {}): { url: string } | { error: string } {
  let url: URL;
  const text = raw.trim();
  try { url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`); } catch { return { error: 'Enter a full link, like https://www.greenhr.in/features/payroll-software' }; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return { error: 'The link must start with https:// or http://' };
  if (OWN_HOSTS.has(url.hostname) && url.pathname.startsWith('/go/')) return { error: 'A short link cannot point to another short link.' };
  for (const [key, value] of [['utm_source', utm.source], ['utm_medium', utm.medium], ['utm_campaign', utm.campaign]] as const) {
    const tag = value ? cleanSlug(value).replace(/-/g, '_') : '';
    if (tag && !url.searchParams.has(key)) url.searchParams.set(key, tag);
  }
  // Our own site lives on www: send clicks there directly instead of through the extra redirect.
  if (url.hostname === 'greenhr.in') url.hostname = 'www.greenhr.in';
  const result = url.toString();
  if (result.length > 1000) return { error: 'That link is too long (over 1000 characters).' };
  return { url: result };
}

/** For a link to our own site: the path + query the website saves as the lead's landing page, so leads can be matched. */
export function ownLandingPage(target: string): string | null {
  try {
    const url = new URL(target);
    return OWN_HOSTS.has(url.hostname) ? (url.pathname + url.search).slice(0, 300) : null;
  } catch {
    return null;
  }
}

// Link-preview fetchers (WhatsApp, LinkedInBot, facebookexternalhit, Slackbot...) and crawlers open the link too: not a person.
// Not "linkedin" or "facebook" alone: their in-app browsers (LinkedInApp, FBAN) are real people.
const BOT_RE = /bot\b|bot\/|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|slack|embedly|curl|wget|python|go-http|java\/|axios|node-fetch|headless|lighthouse|pingdom|uptime/i;

export type Device = 'mobile' | 'tablet' | 'desktop' | 'bot';

export function deviceOf(userAgent: string): Device {
  if (!userAgent || BOT_RE.test(userAgent)) return 'bot';
  if (/ipad|tablet|(android(?!.*mobile))/i.test(userAgent)) return 'tablet';
  if (/mobi|iphone|ipod|android/i.test(userAgent)) return 'mobile';
  return 'desktop';
}

/** "https://www.linkedin.com/feed/..." -> "www.linkedin.com". Our own pages and junk give null. */
export function referrerHost(referrer: string | null): string | null {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return host && !OWN_HOSTS.has(host) ? host.slice(0, 150) : null;
  } catch {
    return null;
  }
}

/** One-way key for "unique people": same IP + same browser gives the same key; the IP cannot be read back from it. */
export const visitorKey = (ip: string, userAgent: string, secret: string) =>
  createHash('sha256').update(`${secret}|${ip}|${userAgent}`).digest('hex').slice(0, 32);
