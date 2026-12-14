// Header mega menu: every page, grouped by section, in one place. Used by the desktop mega menu and the mobile drawer,
// so a new feature, industry, city or tool shows up in the menu automatically.
import type { IconName } from './featureTypes';
import { FEATURES } from './features';
import { PAY_FEATURES } from './features-pay';
import { PEOPLE_FEATURES } from './features-people';
import { TIME_FEATURES } from './features-time';
import { INDUSTRIES } from './industries';
import { CITIES, STATES, cityBySlug, cityPath, statePath } from './locations';
import { HINDI_TOOLS, TOOLS } from './tools';

export type MenuLink = { href: string; label: string; text?: string; icon?: IconName; industry?: string };
export type MenuGroup = { title: string; links: MenuLink[] };
export type MenuSection = { key: string; label: string; href: string; all: string; groups: MenuGroup[] };

const featureLinks = (list: typeof FEATURES) =>
  list.map((item) => ({ href: `/features/${item.slug}`, label: item.name, text: item.short, icon: item.icon }));

const TOP_CITIES = ['noida', 'gurugram', 'mumbai', 'pune', 'bengaluru', 'hyderabad', 'chennai', 'kolkata', 'ahmedabad', 'jaipur', 'lucknow', 'indore'];

export const MENU: MenuSection[] = [
  {
    key: 'features', label: 'Features', href: '/features', all: `All ${FEATURES.length} features`,
    groups: [
      { title: 'Pay & compliance', links: featureLinks(PAY_FEATURES) },
      { title: 'Time & attendance', links: featureLinks(TIME_FEATURES) },
      { title: 'People & growth', links: featureLinks(PEOPLE_FEATURES) },
    ],
  },
  {
    key: 'industries', label: 'Industries', href: '/hrms-for', all: 'All industries',
    groups: [{ title: 'HRMS for your industry', links: INDUSTRIES.map((item) => ({ href: `/hrms-for/${item.slug}`, label: item.name, text: item.needs[0], industry: item.slug })) }],
  },
  {
    key: 'cities', label: 'Cities', href: '/hrms-software', all: `All ${STATES.length} states & ${CITIES.length} cities`,
    groups: [
      { title: 'Popular cities', links: TOP_CITIES.map(cityBySlug).filter((city) => city !== undefined).map((city) => ({ href: cityPath(city), label: city.name })) },
      { title: 'States', links: STATES.map((state) => ({ href: statePath(state), label: state.name })) },
    ],
  },
  {
    key: 'tools', label: 'Free tools', href: '/tools', all: 'All free tools',
    groups: [
      { title: 'Calculators', links: [...TOOLS.map((tool) => ({ href: `/${tool.slug}`, label: tool.name, text: tool.short })), { href: '/income-tax-calculator', label: 'Income tax calculator', text: 'Old vs new regime and monthly TDS.' }, { href: '/hra-calculator', label: 'HRA calculator', text: 'Exempt HRA with the 2026 8-city rule.' }, { href: '/leave-encashment-calculator', label: 'Leave encashment calculator', text: 'Amount and the ₹25 lakh tax limit.' }, { href: '/professional-tax', label: 'Professional tax by state', text: 'Slab rates and a PT calculator for every state.' }] },
      { title: 'Formats & guides', links: [
        { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'Fill in and print a payslip.' },
        { href: '/offer-letter-format', label: 'Offer letter format', text: 'An offer letter, ready to print.' },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
        { href: '/how-to-choose-hrms-software', label: 'How to choose HRMS', text: 'Checklist and demo questions.' },
        { href: '/hr-glossary', label: 'HR glossary', text: 'CTC, LOP, UAN and more, in plain words.' },
        { href: '/free-hrms-software', label: 'Free HRMS software', text: 'Every module free for 7 days.' },
      ] },
      { title: 'हिंदी में', links: [...HINDI_TOOLS.map((tool) => ({ href: `/hi/${tool.slug}`, label: tool.name })), { href: '/hi/income-tax-calculator', label: 'इनकम टैक्स कैलकुलेटर' }] },
    ],
  },
];

/** Plain links next to the mega menus. */
export const MENU_LINKS = [
  { href: '/features/payroll-software', label: 'Payroll' },
  { href: '/contact', label: 'Contact' },
];
