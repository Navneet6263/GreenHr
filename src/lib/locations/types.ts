// Location pages: /hrms-software/[state] and /hrms-software/[state]/[city].
// Every page must carry content that is true and specific to that place — never a template with the name swapped.

import type { Faq } from '../featureTypes';

/** Native language of the state, for the local-language section and the font. */
export type NativeLang = 'hi' | 'mr' | 'gu' | 'pa' | 'bn' | 'as' | 'or' | 'ta' | 'te' | 'kn' | 'ml';

/** GreenHR feature slugs a challenge can link to. */
export type FeatureSlug =
  | 'payroll-software' | 'face-recognition-attendance' | 'geo-fencing-attendance' | 'attendance-management-software'
  | 'leave-management-system' | 'statutory-compliance-software' | 'performance-management-system'
  | 'field-employee-tracking-app' | 'recruitment-onboarding-software' | 'employee-self-service-portal' | 'core-hr-software';

export type Challenge = {
  title: string;      // 3–7 words
  text: string;       // 1–2 sentences: the local HR problem and how the linked GreenHR module handles it
  feature: FeatureSlug;
};

export type StateInfo = {
  slug: string;               // must equal the professional-tax slug, e.g. 'tamil-nadu'
  name: string;               // 'Tamil Nadu'
  nativeName: string;         // in the native script, e.g. 'தமிழ்நாடு'
  lang: NativeLang;
  langName: string;           // 'Tamil'
  intro: string;              // 70–110 words, specific to this state's economy and workforce
  industries: string[];       // 4–6 real, well-known industries/employer clusters
  shopsAct: string;           // exact name of the state's Shops & Establishments Act ('' if unsure)
  lwf?: { text: string; sourceUrl: string }; // Labour Welfare Fund summary, ONLY if verified
  nativeTitle: string;        // headline in the native language
  nativeText: string;         // 2 sentences in the native language
  faqs: Faq[];                // exactly 3, specific to the state
  /** City slug whose photo is used for the state hero (or the state's own slug for Delhi/Chandigarh). */
  photo: string;
};

export type CityInfo = {
  slug: string;               // 'pune'
  name: string;               // 'Pune'
  nativeName: string;         // 'पुणे'
  state: string;              // state slug
  landmark: string;           // famous landmark shown in the photo, e.g. 'Shaniwar Wada'
  intro: string;              // 60–90 words: what makes HR in this city different
  industries: string[];       // 4–6 real industries
  hubs: string[];             // 3–5 real business/industrial areas, e.g. 'Hinjewadi', 'Chakan MIDC'
  challenges: Challenge[];    // exactly 3, each tied to this city's workforce
  nativeTitle: string;
  nativeText: string;         // 2 sentences in the native language
  faqs: Faq[];                // exactly 3, specific to the city
  nearby: string[];           // slugs of other cities in the full city list that are nearby (0–3)
  /** Only for the city where GreenHR's own office is (Noida): its own title and description, extra keywords and FAQs, and the office block. */
  office?: { title: string; description: string; keywords: string[]; faqs: Faq[] };
};
