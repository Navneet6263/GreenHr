import type { Feature } from './featureTypes';

// Performance, hiring and self-service. Capabilities confirmed by the GreenHR team (Dec 2026).

export const PEOPLE_FEATURES: Feature[] = [
  {
    slug: 'performance-management-system', name: 'Performance (PMS)', icon: 'pms', demo: 'pms',
    short: 'Monthly KPI ratings by managers, KRAs and 360° feedback.',
    keyword: 'performance management system',
    title: 'Performance Management System: Monthly KPI Ratings & 360°',
    description: 'GreenHR PMS: set KRAs and KPIs, every manager rates their team’s KPIs every month, and appraisals use a full year of real ratings plus 360° feedback.',
    h1: 'Performance management system with KPIs rated every month',
    intro: 'Each manager rates their team’s KPIs every month in a couple of minutes. By appraisal time you have twelve months of real ratings instead of a memory of the last few weeks.',
    keywords: ['performance management system', 'performance management software', 'KPI software', 'monthly KPI rating', 'appraisal software India', '360 degree feedback software', 'PMS software'],
    points: [
      { title: 'KRAs and KPIs per role', text: 'Set clear, measurable goals for every role and department.' },
      { title: 'Monthly manager ratings', text: 'All managers rate their team’s KPIs every month, with reminders until done.' },
      { title: 'Score at a glance', text: 'Each employee’s monthly score and trend in one view.' },
      { title: '360° feedback', text: 'Add peer and self reviews at appraisal time.' },
      { title: 'Fairer appraisals', text: 'Decisions rest on a year of data, not recent memory.' },
    ],
    steps: ['Set KPIs for each role', 'Managers rate monthly', 'Scores build up over the year', 'Appraisal uses real data'],
    faqs: [
      { q: 'How often are KPIs rated in GreenHR?', a: 'Every month. Each manager rates their team’s KPIs, and the scores build up for the appraisal.' },
      { q: 'Does GreenHR support 360-degree feedback?', a: 'Yes. Peer and self feedback can be added alongside manager ratings.' },
    ],
  },
  {
    slug: 'recruitment-onboarding-software', name: 'Offer & Onboarding', icon: 'offer', demo: 'offer',
    short: 'Offer letters with compliant salary structures and self-onboarding links.',
    keyword: 'employee onboarding software',
    title: 'Offer Letter & Employee Onboarding Software',
    description: 'Generate offer letters with compliant salary structures in GreenHR, schedule interviews and let new joiners complete onboarding themselves through a joining link.',
    h1: 'Employee onboarding software: offer letter to day one, no paperwork',
    intro: 'Pick a salary structure, generate the offer letter, and send the candidate a joining link. They fill in their details and documents themselves — their employee record is ready before day one.',
    keywords: ['offer letter software', 'employee onboarding software', 'onboarding software India', 'recruitment software', 'pre joining portal', 'offer letter generator'],
    points: [
      { title: 'Offer letters in minutes', text: 'Generated from templates with the salary structure filled in.' },
      { title: 'Compliant salary structures', text: 'Worked out as per state and central rules, the same ones payroll uses.' },
      { title: 'Interview scheduling', text: 'Plan interviews and track every candidate’s status.' },
      { title: 'Self-onboarding link', text: 'New joiners add their details and documents themselves.' },
      { title: 'Company intro', text: 'Share introduction videos before day one.' },
    ],
    steps: ['Schedule interviews', 'Generate the offer letter', 'Send the joining link', 'Employee record ready on day one'],
    faqs: [
      { q: 'Can GreenHR generate offer letters?', a: 'Yes. Offer letters are generated from templates with the candidate’s salary structure filled in.' },
      { q: 'Can new joiners onboard themselves?', a: 'Yes. They receive a joining link to fill in their details and upload documents.' },
    ],
  },
  {
    slug: 'employee-self-service-portal', name: 'Employee App (ESS)', icon: 'ess', demo: 'leave',
    short: 'Web, Android, iOS and WhatsApp self-service for every employee.',
    keyword: 'employee self service portal',
    title: 'Employee Self-Service Portal & HR App (Web, Android, iOS)',
    description: 'GreenHR employee self-service on web, Android, iOS and WhatsApp: attendance, leave, payslips, Form 16 and documents without calling HR.',
    h1: 'Employee self-service portal: everything employees ask HR for, on their phone',
    intro: 'Mark attendance, apply for leave, check balances, download payslips and Form 16, and keep documents up to date — on the app, the web or WhatsApp.',
    keywords: ['employee self service portal', 'ESS portal', 'HR mobile app', 'employee app India', 'HRMS mobile app'],
    points: [
      { title: 'Android, iOS and web', text: 'The same data everywhere.' },
      { title: 'WhatsApp access', text: 'Common requests over WhatsApp for staff who rarely use apps.' },
      { title: 'Payslips and Form 16', text: 'Any month’s payslip and the yearly Form 16.' },
      { title: 'Leave and attendance', text: 'Punch, apply and track balances from the phone.' },
    ],
    steps: ['HR invites employees', 'Employees sign in', 'They self-serve', 'HR only approves'],
    faqs: [{ q: 'Is there a GreenHR mobile app?', a: 'Yes, on Android and iOS, alongside the web portal and WhatsApp.' }],
  },
];
