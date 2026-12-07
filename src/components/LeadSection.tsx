import { Check, Mail, Phone } from 'lucide-react';
import { LEAD_INTERESTS } from '@/lib/features';
import { BRAND } from '@/lib/site';
import { LeadForm } from './LeadForm';

const COPY = {
  en: { eyebrow: 'Free demo', title: 'See GreenHR on your own data', text: 'A walkthrough built around your shifts, leave rules and salary structures. No obligation.',
    bullets: ['One-click payroll with PF, ESIC, PT and TDS', 'Face and geo-fenced attendance on the app', 'Setup help from the GreenHR team'], call: 'Prefer to talk now?' },
  hi: { eyebrow: 'फ्री डेमो', title: 'GreenHR को अपने डेटा पर देखें', text: 'आपकी शिफ्ट, छुट्टी नियम और सैलरी स्ट्रक्चर के हिसाब से डेमो। कोई बाध्यता नहीं।',
    bullets: ['PF, ESIC, PT और TDS के साथ वन-क्लिक पेरोल', 'ऐप पर फेस और जियो-फेंस अटेंडेंस', 'GreenHR टीम से सेटअप में मदद'], call: 'अभी बात करना चाहते हैं?' },
};

/** The inquiry block used at the bottom of the home, feature and industry pages. */
export function LeadSection({ interest, lang = 'en', title }: { interest?: string; lang?: 'en' | 'hi'; title?: string }) {
  const c = COPY[lang];
  return (
    <section id="demo" className="relative overflow-hidden bg-navy py-20 text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">{c.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title ?? c.title}</h2>
          <p className="mt-4 max-w-md text-white/70">{c.text}</p>
          <ul className="mt-6 space-y-3 text-sm">
            {c.bullets.map((item) => <li key={item} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-teal-300" aria-hidden />{item}</li>)}
          </ul>
          <div className="mt-8 space-y-2 text-sm text-white/70">
            <p>{c.call}</p>
            <a href={BRAND.phoneHref} className="flex items-center gap-2 font-semibold text-white hover:text-teal-300" data-track="call_click"><Phone className="h-4 w-4" aria-hidden />{BRAND.phone}</a>
            <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-white" data-track="email_click"><Mail className="h-4 w-4" aria-hidden />{BRAND.email}</a>
          </div>
        </div>
        <div className="text-ink"><LeadForm interests={LEAD_INTERESTS} defaultInterest={interest} lang={lang} /></div>
      </div>
    </section>
  );
}
