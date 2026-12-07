// One place for every brand fact and outside link. Change a link here and it changes across the site.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://greenhr.in').replace(/\/$/, '');

/** Real GreenHR app login. TODO: put the exact login URL in .env.local as NEXT_PUBLIC_LOGIN_URL. */
export const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_URL || 'https://www.greencall.in/';
/** Start trial = the existing company registration form on greencall.in. */
export const SIGNUP_URL = process.env.NEXT_PUBLIC_SIGNUP_URL || 'https://www.greencall.in/company_registration.aspx';
export const DEMO_URL = '/contact';

export const BRAND = {
  name: 'GreenHR',
  tagline: 'Hire to Retire HRMS for Indian businesses',
  company: 'Green Call Technology Pvt. Ltd.',
  companyUrl: 'https://www.greencall.in',
  email: 'reachus@greencall.in',
  phone: '+91-120-3101985',
  phoneHref: 'tel:+911203101985',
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
