import type { MetadataRoute } from 'next';
import { FEATURES } from '@/lib/features';
import { INDUSTRIES } from '@/lib/industries';
import { CITIES, STATES, cityPath, statePath } from '@/lib/locations';
import { PT_STATES } from '@/lib/professionalTax';
import { SITE_URL } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

// Bump this date whenever page content changes, so Google re-crawls (don't fake it with "now").
const UPDATED = new Date('2026-12-29');

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency'] = 'monthly'): Entry =>
    ({ url: `${SITE_URL}${path}`, lastModified: UPDATED, changeFrequency, priority });
  // English + Hindi pair, each listing the other (hreflang in the sitemap).
  const pair = (en: string, hi: string, priority: number): Entry[] => {
    const alternates = { languages: { 'en-IN': `${SITE_URL}${en}`, 'hi-IN': `${SITE_URL}${hi}` } };
    return [{ ...page(en, priority), alternates }, { ...page(hi, priority * 0.9), alternates }];
  };
  return [
    ...pair('/', '/hi', 1),
    page('/features', 0.9),
    ...FEATURES.map((item) => page(`/features/${item.slug}`, 0.9)),
    page('/hrms-for', 0.8),
    ...INDUSTRIES.map((item) => page(`/hrms-for/${item.slug}`, 0.7)),
    page('/tools', 0.8),
    ...TOOLS.flatMap((item) => pair(`/${item.slug}`, `/hi/${item.slug}`, 0.9)),
    ...pair('/income-tax-calculator', '/hi/income-tax-calculator', 0.9),
    page('/hra-calculator', 0.8),
    page('/leave-encashment-calculator', 0.8),
    page('/salary-slip-generator', 0.8),
    page('/offer-letter-format', 0.8),
    page('/new-labour-codes', 0.8),
    page('/how-to-choose-hrms-software', 0.8),
    page('/hr-glossary', 0.7),
    page('/professional-tax', 0.8),
    ...PT_STATES.map((state) => page(`/professional-tax/${state.slug}`, state.levies ? 0.7 : 0.5)),
    page('/hrms-software', 0.8),
    ...STATES.map((state) => page(statePath(state), 0.7)),
    ...CITIES.map((city) => page(cityPath(city), 0.7)),
    page('/free-hrms-software', 0.9),
    page('/contact', 0.6),
    page('/login', 0.5),
  ];
}
