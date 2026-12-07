import { PAY_FEATURES } from './features-pay';
import { PEOPLE_FEATURES } from './features-people';
import { TIME_FEATURES } from './features-time';
import type { Feature } from './featureTypes';

export type { DemoName, Faq, Feature, IconName } from './featureTypes';

const bySlug = new Map([...PAY_FEATURES, ...TIME_FEATURES, ...PEOPLE_FEATURES].map((item) => [item.slug, item]));

/** Display order: the strongest selling points first. */
const ORDER = [
  'payroll-software', 'face-recognition-attendance', 'geo-fencing-attendance', 'leave-management-system', 'statutory-compliance-software',
  'performance-management-system', 'field-employee-tracking-app', 'recruitment-onboarding-software', 'attendance-management-software',
  'employee-self-service-portal', 'core-hr-software',
];

export const FEATURES: Feature[] = ORDER.map((slug) => bySlug.get(slug)!);

export const featureBySlug = (slug: string) => bySlug.get(slug);

/** Choices for "Interested in" on the inquiry form; the API only accepts these. */
export const LEAD_INTERESTS = ['Complete HRMS', ...FEATURES.map((item) => item.name)];
