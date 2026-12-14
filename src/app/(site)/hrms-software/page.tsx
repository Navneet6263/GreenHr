import type { Metadata } from 'next';
import Link from 'next/link';
import { Demo } from '@/components/demos/Demo';
import { LeadSection } from '@/components/LeadSection';
import { PhotoCard } from '@/components/location/LocationParts';
import { CtaButtons } from '@/components/Sections';
import { CITIES, STATES, citiesIn, cityPath, photoFor, ptBadge, statePath } from '@/lib/locations';
import { og } from '@/lib/meta';

const DESCRIPTION = 'GreenHR HRMS and payroll software across India: state-wise professional tax and labour rules, face and geo-fenced attendance, and one-click payroll for businesses in every major city.';

export const metadata: Metadata = {
  title: { absolute: 'HRMS Software by State & City in India | GreenHR' },
  description: DESCRIPTION,
  keywords: ['HRMS software by state', 'HRMS software by city', 'payroll software India state wise', 'HRMS software near me'],
  alternates: { canonical: '/hrms-software' },
  openGraph: og('HRMS & Payroll Software Across India | GreenHR', DESCRIPTION, '/hrms-software'),
};

export default function LocationsHub() {
  const sorted = [...CITIES].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="wrap grid items-center gap-12 pt-10 pb-16 sm:pt-12 sm:pb-24 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/70"><Link href="/" className="hover:text-white">Home</Link> / <span className="text-white">HRMS software</span></nav>
            <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-5xl">HRMS software by state: HR and payroll for every part of India</h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">Professional tax, shops and establishment rules and the language your team speaks change from state to state. GreenHR handles each one. Pick your state or city.</p>
            <div className="mt-8"><CtaButtons dark demoHref="#demo" /></div>
          </div>
          <div className="hidden lg:block"><Demo name="compliance" /></div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-8">Choose your state</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATES.map((state) => {
              const cities = citiesIn(state.slug);
              return <PhotoCard key={state.slug} href={statePath(state)} photo={photoFor(state.photo)} title={`HRMS in ${state.name}`}
                subtitle={cities.length ? cities.map((city) => city.name).join(' · ') : state.nativeName} badge={ptBadge(state.slug)} />;
            })}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16">
        <div className="wrap">
          <h2 className="h2 mb-6">All cities</h2>
          <ul className="columns-2 gap-6 text-sm sm:columns-3 lg:columns-5">
            {sorted.map((city) => <li key={city.slug} className="mb-2"><Link href={cityPath(city)} className="text-ink-soft hover:text-brand">HRMS software in {city.name}</Link></li>)}
          </ul>
        </div>
      </section>

      <LeadSection />
    </>
  );
}
