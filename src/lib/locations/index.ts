import { PT_STATES } from '../professionalTax';
import { NE_CITIES, NE_STATES } from './north-east';
import { PHOTOS, type CityPhoto } from './photos';
import type { CityInfo, NativeLang, StateInfo } from './types';
import { WS_CITIES, WS_STATES } from './west-south';

export type { CityInfo, StateInfo } from './types';

export const STATES: StateInfo[] = [...WS_STATES, ...NE_STATES].sort((a, b) => a.name.localeCompare(b.name));
export const CITIES: CityInfo[] = [...WS_CITIES, ...NE_CITIES];

export const stateBySlug = (slug: string) => STATES.find((item) => item.slug === slug);
export const cityBySlug = (slug: string) => CITIES.find((item) => item.slug === slug);
export const citiesIn = (state: string) => CITIES.filter((item) => item.state === state);
export const photoFor = (slug: string): CityPhoto | undefined => PHOTOS[slug];

export const cityPath = (city: CityInfo) => `/hrms-software/${city.state}/${city.slug}`;
export const statePath = (state: StateInfo) => `/hrms-software/${state.slug}`;

/** BCP-47 tag for the lang attribute of the native-language section. */
export const LANG_TAG: Record<NativeLang, string> = { hi: 'hi', mr: 'mr', gu: 'gu', pa: 'pa', bn: 'bn', as: 'as', or: 'or', ta: 'ta', te: 'te', kn: 'kn', ml: 'ml' };

/** Short product badge for photo cards, e.g. "PT ₹200/mo handled" or "No PT · payroll ready". */
export function ptBadge(stateSlug: string): string {
  const pt = PT_STATES.find((item) => item.slug === stateSlug);
  if (!pt || !pt.levies) return 'No PT · payroll ready';
  const top = pt.slabs[pt.slabs.length - 1]?.tax ?? 0;
  const per = pt.basis === 'half-yearly' ? '/half-yr' : pt.basis === 'annual' ? '/yr' : '/mo';
  return `PT ₹${top.toLocaleString('en-IN')}${per} handled`;
}

/** One-line professional tax fact for the state, from the verified PT data. */
export function ptSummary(stateSlug: string): { text: string; levies: boolean } {
  const pt = PT_STATES.find((item) => item.slug === stateSlug);
  if (!pt) return { text: 'Check state professional tax rules', levies: false };
  if (!pt.levies) return { text: `No professional tax on salaries in ${pt.name}`, levies: false };
  const top = pt.slabs[pt.slabs.length - 1]?.tax ?? 0;
  const per = pt.basis === 'half-yearly' ? 'half-year' : pt.basis === 'annual' ? 'year' : 'month';
  const special = pt.specialMonth ? `, ₹${pt.specialMonth.tax} in ${pt.specialMonth.month}` : '';
  return { text: `Up to ₹${top.toLocaleString('en-IN')} per ${per}${special} · max ₹${pt.annualMax.toLocaleString('en-IN')}/year`, levies: true };
}

/** Lower-case the first letter for use mid-sentence, but keep acronyms like "IT" or "BPO". */
export const midSentence = (text: string) => (/^[A-Z]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1));
