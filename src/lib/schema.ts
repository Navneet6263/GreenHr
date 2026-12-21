import type { Faq } from './features';
import { APP_LINKS, BRAND, SITE_URL, SOCIAL_LINKS } from './site';

// Structured data (JSON-LD). Google uses it for rich results and to understand who runs the site.

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND.company,
  alternateName: BRAND.name,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/greenhr-logo.png`,
  email: BRAND.email,
  telephone: BRAND.phone,
  address: {
    '@type': 'PostalAddress', streetAddress: BRAND.address.street, addressLocality: BRAND.address.city,
    addressRegion: BRAND.address.region, postalCode: BRAND.address.postalCode, addressCountry: BRAND.address.country,
  },
  contactPoint: [{ '@type': 'ContactPoint', telephone: BRAND.phone, email: BRAND.email, contactType: 'customer support', areaServed: 'IN' },
    { '@type': 'ContactPoint', telephone: BRAND.phone, email: BRAND.email, contactType: 'sales', areaServed: 'IN' }],
  // Official profiles of the same company and product, so Google can tie them together.
  sameAs: [BRAND.companyUrl, APP_LINKS.android, APP_LINKS.ios, ...SOCIAL_LINKS.map((item) => item.href)],
});

/** The GreenHR employee app on Google Play and the App Store. */
export const mobileAppLd = () => [
  { os: 'ANDROID', url: APP_LINKS.android },
  { os: 'IOS', url: APP_LINKS.ios },
].map((app) => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: `${BRAND.name} employee app`,
  operatingSystem: app.os,
  applicationCategory: 'BusinessApplication',
  url: app.url,
  description: 'Face-verified attendance, leave, payslips and HR requests for GreenHR employees.',
  publisher: { '@id': `${SITE_URL}/#organization` },
}));

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: BRAND.name,
  url: SITE_URL,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#organization` },
});

export const softwareLd = (description: string, path = '/', featureList?: string[]) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: BRAND.name,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Human Resource Management Software',
  operatingSystem: BRAND.apps,
  url: `${SITE_URL}${path}`,
  description,
  ...(featureList ? { featureList } : {}),
  publisher: { '@id': `${SITE_URL}/#organization` },
  // Add "offers" and "aggregateRating" only when real pricing and real reviews exist.
});

export const faqLd = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
});

export const breadcrumbLd = (crumbs: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: `${SITE_URL}${crumb.path}` })),
});

/** GreenHR offered in a place. No local address: GreenHR is run from Noida, so no LocalBusiness markup per city. */
export const serviceLd = (name: string, description: string, path: string, area: { type: 'City' | 'State'; name: string; state?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE_URL}${path}`,
  serviceType: 'HRMS and payroll software',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: area.type === 'City'
    ? { '@type': 'City', name: area.name, containedInPlace: { '@type': 'State', name: area.state } }
    : { '@type': 'State', name: area.name, containedInPlace: { '@type': 'Country', name: 'India' } },
});
