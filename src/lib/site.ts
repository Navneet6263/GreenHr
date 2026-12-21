// One place for every brand fact and outside link. Change a link here and it changes across the site.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.greenhr.in').replace(/\/$/, '');

/**
 * Start free trial = GreenHR's company registration. It emails the login ID and password, so for now every
 * "Start free trial" button goes there. Our own trial form (/start-free-trial, dbo.greenhr_web_trials) is kept
 * in the code but switched off until the registration API is ready: then point TRIAL_URL back to '/start-free-trial'
 * and remove the redirect in next.config.ts.
 */
export const TRIAL_URL = 'https://greencall.in/company_registration.aspx';
/** Length of the free trial, in days (shown on buttons). */
export const TRIAL_DAYS = 7;
/** WhatsApp number for the "chat with us" button after a demo request, digits with country code (e.g. 919560406444). Empty = button hidden. */
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');

/** App logins (from the GreenHR team, Dec 2026). */
export const LOGINS = [
  { key: 'ess', label: 'Employee login', tag: 'ESS', text: 'Payslips, leave and attendance', href: 'https://greencall.co.in/MyEss/' },
  { key: 'hr', label: 'Company login', tag: 'HR', text: 'HR, payroll and admin', href: 'https://greencall.co.in/HRIS/' },
] as const;

export const APP_LINKS = {
  android: 'https://play.google.com/store/apps/details?id=com.gc.tech&hl=en_IN',
  ios: 'https://apps.apple.com/in/app/greenhr/id6760700218',
};
/** Official social profiles: linked in the footer and listed in the Organization schema (sameAs), so Google ties them to GreenHR. */
export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/greenhr_hrms/' },
];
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

