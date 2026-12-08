// One place for every brand fact and outside link. Change a link here and it changes across the site.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://greenhr.in').replace(/\/$/, '');

/** Start free trial: our own multi-step form, saved to SQL Server (dbo.greenhr_web_trials). */
export const TRIAL_PATH = '/start-free-trial';
/** Length of the free trial, in days (shown on buttons and the trial page). */
export const TRIAL_DAYS = 7;
// Login link is switched off for now (no Login button on the site). When the real app login URL is known,
// add it back here and in Header.tsx / Footer.tsx.
export const DEMO_URL = '/contact';

export const BRAND = {
  name: 'GreenHR',
  tagline: 'Hire to Retire HRMS for Indian businesses',
  company: 'Green Call Technology Pvt. Ltd.',
  companyUrl: 'https://www.greencall.in',
  email: 'care@greenhr.in',
  // Helpline shown everywhere on the site (header strip, footer, contact, forms, schema).
  phone: '+91 95604 06444',
  phoneHref: 'tel:+919560406444',
  address: {
    street: 'A-43, Sector 67',
    city: 'Noida',
    region: 'Uttar Pradesh',
    postalCode: '201301',
    country: 'IN',
    full: 'A-43, Sector 67, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301',
  },
  // Taken from greencall.in. Keep only what the company can show proof of.
  empanelment: ['NICSI', 'HARTRON'],
  apps: 'Web, Android and iOS',
};

export const NAV = [
  { href: '/features', label: 'Features' },
  { href: '/features/payroll-software', label: 'Payroll' },
  { href: '/hrms-for', label: 'Industries' },
  { href: '/hrms-software', label: 'Cities' },
  { href: '/tools', label: 'Free tools' },
  { href: '/contact', label: 'Contact' },
];
