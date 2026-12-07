export type Faq = { q: string; a: string };

/** Must match the names in components/demos/Demo.tsx. */
export type DemoName = 'face' | 'geofence' | 'field' | 'payroll' | 'leave' | 'pms' | 'compliance' | 'offer';
export type IconName = 'payroll' | 'face' | 'geofence' | 'attendance' | 'leave' | 'compliance' | 'pms' | 'offer' | 'field' | 'ess' | 'core';

export type Feature = {
  slug: string;
  /** Short module name used in menus and cards. */
  name: string;
  short: string;
  icon: IconName;
  demo: DemoName;
  /** Main search phrase this page should rank for. */
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  keywords: string[];
  points: { title: string; text: string }[];
  steps: string[];
  faqs: Faq[];
};
