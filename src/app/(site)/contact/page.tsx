import type { Metadata } from 'next';
import { CalendarCheck, Mail, MapPin, MessageSquare, Phone, PlayCircle, Rocket } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/LeadForm';
import { PageHero } from '@/components/PageHero';
import { LEAD_INTERESTS } from '@/lib/features';
import { og } from '@/lib/meta';
import { breadcrumbLd } from '@/lib/schema';
import Link from 'next/link';
import { BRAND, TRIAL_PATH } from '@/lib/site';

const DESCRIPTION = `Book a free GreenHR HRMS demo, or talk to the team in Noida. Call ${BRAND.phone} or email ${BRAND.email}.`;

export const metadata: Metadata = {
  title: { absolute: 'Book a Free HRMS Demo | Contact GreenHR' },
  description: DESCRIPTION,
  keywords: ['HRMS demo', 'HRMS software demo', 'payroll software demo', 'GreenHR contact'],
  alternates: { canonical: '/contact' },
  openGraph: og('Book a free GreenHR demo', DESCRIPTION, '/contact'),
};

const STEPS = [
  { icon: <MessageSquare className="h-5 w-5" aria-hidden />, title: 'Tell us about your team', text: 'Headcount, locations, shifts and how you run payroll today.' },
  { icon: <PlayCircle className="h-5 w-5" aria-hidden />, title: 'See it on your setup', text: 'Face attendance, leave rules and one-click payroll, shown with your structure.' },
  { icon: <Rocket className="h-5 w-5" aria-hidden />, title: 'Start when you’re ready', text: 'Start a 7-day free trial set up with your own rules, and move your employee data in.' },
];

const CONTACT = [
  { icon: <Phone className="h-5 w-5" aria-hidden />, label: 'Call', value: BRAND.phone, href: BRAND.phoneHref, track: 'call_click' },
  { icon: <Mail className="h-5 w-5" aria-hidden />, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}`, track: 'email_click' },
  { icon: <MapPin className="h-5 w-5" aria-hidden />, label: 'Office', value: BRAND.address.full, href: undefined, track: undefined },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <PageHero crumbs={[{ label: 'Contact' }]} eyebrow={{ icon: <CalendarCheck className="h-3.5 w-3.5" aria-hidden />, text: 'Free demo · no obligation' }}
        title="Book a free HRMS demo on your own HR setup"
        subtitle="Share a few details and the GreenHR team will call you to plan a demo around your shifts, leave rules and salary structures."
        points={['Payroll with PF, ESIC, PT, TDS', 'Face & geo-fenced attendance', 'Labour-code ready']}
        actions={<p className="text-sm text-ink-soft">Prefer to try it yourself? <Link href={TRIAL_PATH} className="font-semibold text-brand" data-track="trial_click">Start a 7-day free trial →</Link></p>}
        aside={<LeadForm interests={LEAD_INTERESTS} />} />

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-10">What happens next</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative rounded-2xl border border-line bg-white p-6">
                <span aria-hidden className="absolute top-5 right-6 text-5xl font-bold text-ink/5">0{index + 1}</span>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">{step.icon}</span>
                <h3 className="mt-5 font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="wrap">
          <h2 className="h2 mb-10">Talk to the GreenHR team</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {CONTACT.map((item) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">{item.icon}</span>
                  <span className="mt-4 block text-xs font-semibold tracking-wider text-ink-soft uppercase">{item.label}</span>
                  <span className="mt-1 block font-medium text-ink">{item.value}</span>
                </>
              );
              return item.href
                ? <a key={item.label} href={item.href} data-track={item.track} className="rounded-2xl border border-line bg-white p-6 transition hover:border-brand hover:shadow-lg">{body}</a>
                : <div key={item.label} className="rounded-2xl border border-line bg-white p-6">{body}</div>;
            })}
          </div>
          <p className="mt-6 text-sm text-ink-soft">GreenHR is a product of {BRAND.company}</p>
        </div>
      </section>
    </>
  );
}
