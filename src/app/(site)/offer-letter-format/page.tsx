import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileSignature } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import { OfferLetter } from '@/components/tools/OfferLetter';
import type { Faq } from '@/lib/featureTypes';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL, TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

const PATH = '/offer-letter-format';
const DESCRIPTION = 'Free offer letter format for Indian companies: fill in the role, CTC, joining date, probation and notice period, then print or save the letter as a PDF.';

export const metadata: Metadata = {
  title: { absolute: 'Offer Letter Format: Free Template You Can Fill & Print | GreenHR' },
  description: DESCRIPTION,
  keywords: ['offer letter format', 'offer letter template', 'job offer letter format India', 'offer letter format in word', 'offer letter sample', 'appointment letter vs offer letter'],
  alternates: { canonical: PATH },
  openGraph: og('Offer letter format you can fill and print', DESCRIPTION, PATH),
};

const MUST_HAVE: [string, string][] = [
  ['Job title, team and location', 'So there is no argument later about what the person was hired to do and where.'],
  ['CTC and salary break-up', 'State the annual CTC in figures and words, and attach the monthly break-up with PF and ESI.'],
  ['Joining date and offer deadline', 'A clear date to join, and a date after which the offer lapses if not accepted.'],
  ['Probation and notice period', 'How long probation lasts and how much notice each side gives, before and after confirmation.'],
  ['Conditions', 'Document and reference checks, and the policies the person agrees to follow.'],
  ['Signatures', 'Signed by an authorised person, with space for the candidate to sign and date their acceptance.'],
];

const FAQS: Faq[] = [
  { q: 'What is the difference between an offer letter and an appointment letter?', a: 'An offer letter is sent before joining and lists the main terms the candidate is accepting. The appointment letter is issued on or after joining and is the formal record of employment. Under the new labour codes, every worker is to get an appointment letter, so do not stop at the offer letter.' },
  { q: 'Is an offer letter legally binding?', a: 'Once the candidate signs and accepts it, an offer letter works as an agreement on the terms it states. Keep it accurate and consistent with the appointment letter that follows.' },
  { q: 'Should the offer letter show the full salary break-up?', a: 'Show the annual CTC in the letter and attach a monthly break-up as an annexure: basic, allowances, employer PF and other benefits. Under the labour codes, basic and DA should be at least half of total pay.' },
  { q: 'Can I send the offer letter by email?', a: 'Yes. Save it as a PDF from this page and email it. Ask the candidate to reply with a signed copy or an email acceptance before the deadline.' },
  { q: 'Do you store the details I type here?', a: 'No. The template runs in your browser only. Nothing is sent to GreenHR or saved.' },
];

export default function OfferLetterPage() {
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Offer letter format generator', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, inLanguage: 'en-IN',
    applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[appLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free tools', path: '/tools' }, { name: 'Offer letter format', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'Free tools', href: '/tools' }, { label: 'Offer letter format' }]}
        eyebrow={{ icon: <FileSignature className="h-3.5 w-3.5" aria-hidden />, text: 'Free · no sign-up · prints to PDF' }}
        title="Offer letter format you can fill in and print"
        subtitle="Type the role, CTC, joining date, probation and notice period. The letter writes itself on the right, with the CTC in words, ready to print on your letterhead or send as a PDF."
        points={['Indian offer letter format', 'CTC in figures and words', 'Acceptance signature block']} />

      <section className="py-12"><div className="wrap"><OfferLetter /></div></section>

      <section className="cv-auto bg-canvas py-16">
        <div className="wrap">
          <h2 className="h2 max-w-2xl">What every offer letter should include</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MUST_HAVE.map(([title, text], index) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-6">
                <span className="text-sm font-bold text-brand">0{index + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cv-auto py-16">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">Hiring every month?</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Send offer letters from GreenHR, with the salary structure built in</h2>
              <p className="mt-3 text-white/75">Pick a template, choose the salary structure and send. When the candidate joins, their record, salary and documents are already in place.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-primary bg-white px-5 py-3 text-navy hover:bg-teal-50" data-track="trial_click">Try free for {TRIAL_DAYS} days</a>
              <Link href="/features/recruitment-onboarding-software" className="btn-outline-light px-5 py-3">See onboarding<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="Offer letter format: questions" /></div>
      <LinkGrid title="More free HR tools" links={[
        { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'A payslip in two minutes.' },
        { href: '/salary-calculator', label: 'Salary calculator', text: 'Turn a CTC into monthly in-hand pay.' },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
        { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
        { href: '/gratuity-calculator', label: 'Gratuity calculator', text: 'Amount and eligibility.' },
        { href: '/esi-calculator', label: 'ESI calculator', text: 'ESIC eligibility and contribution.' },
      ]} />
    </>
  );
}
