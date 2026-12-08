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
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'manufacturing', name: 'Manufacturing', keyword: 'HRMS for manufacturing',
    needs: ['Shift rosters across day, night and rotating shifts', 'Biometric attendance for large shop-floor teams', 'Overtime that must reach payroll correctly', 'PF and ESI for a large workforce'],
    features: ['face-recognition-attendance', 'payroll-software', 'statutory-compliance-software', 'leave-management-system'],
    faqs: [{ q: 'Can GreenHR handle rotating shifts in a factory?', a: 'Yes. Flexible shifts can be created and assigned by team, and attendance from biometric devices flows into payroll.' }],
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
    faqs: [{ q: 'Is there a free trial for small businesses?', a: 'Yes. Start a 7-day free trial from the Start free trial page: pick the modules you want and a time for a short setup call.' }],
  },
];

export const industryBySlug = (slug: string) => INDUSTRIES.find((item) => item.slug === slug);
