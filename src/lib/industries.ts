import type { Faq } from './features';

// "HRMS for <industry>" pages. Each says what that industry struggles with and which GreenHR modules help.
// Never claim a customer in an industry unless the company confirms it.

export type Industry = {
  slug: string;
  name: string;
  keyword: string;
  needs: string[];
  /** Feature slugs most useful for this industry, in order. */
  features: string[];
  faqs: Faq[];
  /**
   * Only for industries where Search Console shows real demand: own title and H1 (both must contain `keyword`),
   * an intro and a step-by-step month in GreenHR. Every step must describe a capability already on the feature pages.
   */
  deep?: {
    title: string;
    h1: string;
    description: string;
    keywords: string[];
    intro: string;
    workflowTitle: string;
    workflow: { title: string; text: string; feature: string }[];
  };
};

export const INDUSTRIES: Industry[] = [
  {
    // Search Console (Dec 2026): "hr software for manufacturing companies" is the site's most-shown search, at position ~68.
    slug: 'manufacturing', name: 'Manufacturing', keyword: 'HR software for manufacturing companies',
    needs: ['Shift rosters across day, night and rotating shifts', 'Biometric attendance for large shop-floor teams', 'Overtime that must reach payroll correctly', 'PF and ESI for a large workforce'],
    features: ['face-recognition-attendance', 'payroll-software', 'statutory-compliance-software', 'leave-management-system'],
    faqs: [
      { q: 'Can GreenHR handle rotating shifts in a factory?', a: 'Yes. Flexible shifts can be created and assigned by team, and attendance from biometric devices flows into payroll.' },
      { q: 'Can we use our existing biometric machines?', a: 'Yes. Existing biometric devices can be connected, and you can add face or geo-fenced phone attendance only where you want it.' },
      { q: 'Can one account cover more than one plant?', a: 'Yes. Each plant or unit is a location with its own geo-fence and shifts, and payroll for all of them runs together.' },
      { q: 'Does overtime reach payroll automatically?', a: 'Yes. Overtime and late marks are worked out from attendance against each shift and flow into payroll, where HR checks them in the provisional run before finalising.' },
      { q: 'Can we keep registers ready for a labour inspection?', a: 'Yes. Form A, B, C and D registers are generated from live HR and payroll data and can be downloaded at any time.' },
    ],
    deep: {
      title: 'HR Software for Manufacturing Companies | HRMS by GreenHR',
      h1: 'HR software for manufacturing companies',
      description: 'GreenHR HR software for manufacturing companies: face, geo-fence or biometric attendance, day, night and rotating shifts, overtime into payroll, PF, ESIC and Form A–D registers.',
      keywords: ['HRMS for manufacturing', 'HR software for manufacturing industry', 'HRMS software for manufacturing companies', 'payroll system for manufacturing industry'],
      intro: 'A factory’s HR month is decided on the shop floor. Workers punch in across day, night and rotating shifts, sometimes at a second unit as well as the main plant. Supervisors approve overtime, HR chases missed punches before payroll, and PF and ESIC must be right for every worker, including those who joined or left mid-month. GreenHR keeps that whole chain in one system: attendance by face, geo-fence or the biometric machines you already have, shifts and weekly offs, late marks and overtime, a provisional payroll to check, then one-click payroll with statutory registers.',
      workflowTitle: 'How a factory month runs in GreenHR',
      workflow: [
        { title: 'Set up plants, shifts and fences', text: 'Add each plant or unit as a location with its own geo-fence, then create day, night and rotating shifts with weekly offs and assign them by team.', feature: 'attendance-management-software' },
        { title: 'Every punch tied to the right worker', text: 'Workers punch with face verification on the GreenHR app or on biometric devices you already have. A punch can also require being inside the plant’s geo-fence, which ends buddy punching.', feature: 'face-recognition-attendance' },
        { title: 'Late marks and overtime counted', text: 'Attendance is checked against each worker’s shift, so late marks and overtime are worked out and reach payroll instead of being added by hand.', feature: 'attendance-management-software' },
        { title: 'Leave without paper slips', text: 'Workers apply on the app or over WhatsApp, supervisors approve in a tap, and balances credit themselves every month.', feature: 'leave-management-system' },
        { title: 'Check a provisional payroll', text: 'Before closing the month, HR sees the whole payroll as a draft and catches missed punches, unpaid leave and mid-month joiners and leavers.', feature: 'payroll-software' },
        { title: 'One click, then registers', text: 'Final payroll works out PF, ESIC, PT and TDS where they apply, payslips reach workers on the app, and Form A, B, C and D registers come from the same data.', feature: 'statutory-compliance-software' },
      ],
    },
  },
  {
    slug: 'it-companies', name: 'IT & Software Companies', keyword: 'HRMS for IT companies',
    needs: ['Fast hiring and smooth onboarding', 'Hybrid and remote attendance', 'KRA-based appraisals', 'Self-service for a tech-savvy team'],
    features: ['recruitment-onboarding-software', 'performance-management-system', 'employee-self-service-portal', 'payroll-software'],
    faqs: [{ q: 'Does GreenHR support remote attendance?', a: 'Yes. Employees can mark geo-tagged attendance or face-recognition attendance from the mobile app.' }],
  },
  {
    slug: 'hospitals', name: 'Hospitals & Healthcare', keyword: 'HRMS for hospitals',
    needs: ['24×7 shift rosters for doctors, nurses and staff', 'Documents and licences kept on record', 'Accurate night-shift and overtime pay', 'Leave planning without gaps in cover'],
    features: ['attendance-management-software', 'leave-management-system', 'payroll-software', 'employee-self-service-portal'],
    faqs: [{ q: 'Can staff documents be stored in GreenHR?', a: 'Yes. The document repository and employee Doc-Vault keep each employee’s documents in one place.' }],
  },
  {
    slug: 'schools-colleges', name: 'Schools & Colleges', keyword: 'HRMS for schools',
    needs: ['Teaching and non-teaching staff on different rules', 'Simple attendance for staff', 'Monthly payroll with PF and TDS', 'Appraisals for faculty'],
    features: ['payroll-software', 'attendance-management-software', 'performance-management-system', 'employee-self-service-portal'],
    faqs: [{ q: 'Is GreenHR suitable for a single school?', a: 'Yes. GreenHR is built for small organisations going digital for the first time as well as larger groups.' }],
  },
  {
    slug: 'retail', name: 'Retail & Stores', keyword: 'HRMS for retail',
    needs: ['Staff spread across many stores', 'Shift and weekly-off planning', 'Attendance at each store location', 'High joining and exit volume'],
    features: ['geo-fencing-attendance', 'face-recognition-attendance', 'recruitment-onboarding-software', 'leave-management-system'],
    faqs: [{ q: 'Can staff in different stores mark attendance?', a: 'Yes. Geo-tagged and face-recognition attendance work from each store location.' }],
  },
  {
    slug: 'logistics', name: 'Logistics & Transport', keyword: 'HRMS for logistics',
    needs: ['Drivers and field staff away from office', 'Route and visit tracking', 'Travel claims tied to real trips', 'Attendance without a fixed workplace'],
    features: ['field-employee-tracking-app', 'attendance-management-software', 'payroll-software', 'employee-self-service-portal'],
    faqs: [{ q: 'Can we track field staff routes?', a: 'Yes. Field employee tracking shows a route map with geo-tagged points.' }],
  },
  {
    slug: 'security-facility-services', name: 'Security Agencies & Facility Services', keyword: 'HRMS for security agencies',
    needs: ['Guards deployed at many client sites', 'Site-wise attendance proof', 'PF, ESI and minimum-wage compliance', 'High headcount, monthly payroll'],
    features: ['geo-fencing-attendance', 'face-recognition-attendance', 'payroll-software', 'statutory-compliance-software'],
    faqs: [{ q: 'Can attendance be proved at the client site?', a: 'Geo-tagged and face-recognition attendance record where and who punched in.' }],
  },
  {
    slug: 'construction', name: 'Construction & Real Estate', keyword: 'HRMS for construction',
    needs: ['Teams spread across project sites', 'Site attendance with location', 'Contract and permanent staff together', 'Statutory payroll for site workers'],
    features: ['geo-fencing-attendance', 'field-employee-tracking-app', 'payroll-software', 'statutory-compliance-software'],
    faqs: [{ q: 'Does GreenHR work for staff at project sites?', a: 'Yes. Site staff can mark geo-tagged attendance from the mobile app.' }],
  },
  {
    slug: 'bpo-call-centres', name: 'BPO & Call Centres', keyword: 'HRMS for BPO',
    needs: ['Rotating and night shifts', 'Large batches of new joiners', 'Performance targets per agent', 'Quick self-service for payslips and leave'],
    features: ['attendance-management-software', 'recruitment-onboarding-software', 'performance-management-system', 'employee-self-service-portal'],
    faqs: [{ q: 'Can GreenHR onboard large batches of joiners?', a: 'Yes. New joiners complete onboarding themselves through joining links, so HR only reviews.' }],
  },
  {
    slug: 'startups-smes', name: 'Small Businesses & MSMEs', keyword: 'HRMS for small business',
    needs: ['Moving from Excel and WhatsApp to one system', 'Payroll compliance without a big HR team', 'Low setup effort', 'Room to grow as headcount rises'],
    features: ['payroll-software', 'attendance-management-software', 'employee-self-service-portal', 'core-hr-software'],
    faqs: [{ q: 'Is there a free trial for small businesses?', a: 'Yes. Register your company for a 7-day free trial; the login ID and password come to your email.' }],
  },
];

export const industryBySlug = (slug: string) => INDUSTRIES.find((item) => item.slug === slug);
