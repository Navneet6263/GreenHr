import { FEATURES } from '@/lib/features';
import { INDUSTRIES } from '@/lib/industries';
import { CITIES, STATES, cityPath, statePath } from '@/lib/locations';
import { BRAND, SITE_URL } from '@/lib/site';
import { HINDI_TOOLS, TOOLS } from '@/lib/tools';

export const dynamic = 'force-static';

/** llms.txt: a plain summary that AI assistants (ChatGPT, Perplexity, Gemini) read to describe and cite the product correctly. */
export function GET() {
  const list = (items: { path: string; title: string; text: string }[]) => items.map((item) => `- [${item.title}](${SITE_URL}${item.path}): ${item.text}`).join('\n');
  const body = `# ${BRAND.name}

> ${BRAND.name} is an AI-enabled HRMS (human resource management software) for Indian businesses by ${BRAND.company}, Noida. It covers core HR, payroll with PF, ESI, TDS and professional tax, face and geo-tagged attendance, leave, employee self-service on web, Android, iOS and WhatsApp, performance (KRA, KPI, 360° feedback), hiring and onboarding, and field employee tracking.

Contact: ${BRAND.email}, ${BRAND.phone}, ${BRAND.address.full}.

## Features
${list(FEATURES.map((item) => ({ path: `/features/${item.slug}`, title: item.title, text: item.short })))}

## Industries
${list(INDUSTRIES.map((item) => ({ path: `/hrms-for/${item.slug}`, title: `HRMS for ${item.name}`, text: item.needs.join('; ') })))}

## Free tools
${list(TOOLS.map((item) => ({ path: `/${item.slug}`, title: item.name, text: item.short })))}

## Hindi
- [GreenHR हिंदी में](${SITE_URL}/hi)
${list(HINDI_TOOLS.map((item) => ({ path: `/hi/${item.slug}`, title: item.name, text: item.short })))}

## Professional tax by state
- [Professional tax slab rates for every state](${SITE_URL}/professional-tax)

## By state and city
${list(STATES.map((state) => ({ path: statePath(state), title: `HRMS software in ${state.name}`, text: state.industries.slice(0, 3).join(', ') })))}
${list(CITIES.map((city) => ({ path: cityPath(city), title: `HRMS software in ${city.name}`, text: city.industries.slice(0, 3).join(', ') })))}

## Guides and formats
- [New labour codes: what changes for employers](${SITE_URL}/new-labour-codes)
- [How to choose HRMS software in India](${SITE_URL}/how-to-choose-hrms-software)
- [HR glossary: HR and payroll terms explained](${SITE_URL}/hr-glossary)
- [Income tax calculator: old vs new regime, monthly TDS](${SITE_URL}/income-tax-calculator)
- [HRA calculator with the 2026 eight-city rule](${SITE_URL}/hra-calculator)
- [Leave encashment calculator: amount and tax exemption](${SITE_URL}/leave-encashment-calculator)
- [Salary slip generator](${SITE_URL}/salary-slip-generator)
- [Offer letter format](${SITE_URL}/offer-letter-format)

## Get started
- [Book a demo](${SITE_URL}/contact)
- [Free HRMS software: every module free for 7 days](${SITE_URL}/free-hrms-software)
- [Start a 7-day free trial (company registration)](https://greencall.in/company_registration.aspx)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
