import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Building2, Factory, Languages, Receipt } from 'lucide-react';
import { Demo } from '@/components/demos/Demo';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { ComplianceBlock } from '@/components/location/ComplianceBlock';
import { Chips, Glance, LocationHero, NativeCard, PhotoCard } from '@/components/location/LocationParts';
import { FaqList } from '@/components/Sections';
import { LANG_TAG, STATES, citiesIn, cityPath, photoFor, ptBadge, ptSummary, stateBySlug, statePath, midSentence } from '@/lib/locations';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd, serviceLd } from '@/lib/schema';

type Props = { params: Promise<{ state: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => STATES.map((state) => ({ state: state.slug }));

const describe = (name: string, industries: string[], cities: string[]) =>
  `HRMS and payroll software for ${name}${cities.length ? ` (${cities.slice(0, 3).join(', ')})` : ''}: built for ${industries.slice(0, 2).map(midSentence).join(' and ')}, with state compliance, face attendance and one-click payroll.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = stateBySlug((await params).state);
  if (!state) return {};
  const path = statePath(state);
  const cities = citiesIn(state.slug).map((city) => city.name);
  const title = `HRMS Software in ${state.name}: HR & Payroll | GreenHR`;
  const description = describe(state.name, state.industries, cities);
  const photo = photoFor(state.photo);
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    keywords: [`HRMS software in ${state.name}`, `HRMS software ${state.name}`, `payroll software ${state.name}`, `HR software ${state.name}`, `${state.name} labour law compliance software`, ...cities.map((city) => `HRMS software ${city}`), `${state.nativeName} HRMS`],
    openGraph: { ...og(title, description, path), ...(photo ? { images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }] } : {}) },
  };
}

export default async function StatePage({ params }: Props) {
  const state = stateBySlug((await params).state);
  if (!state) notFound();
  const path = statePath(state);
  const cities = citiesIn(state.slug);
  const pt = ptSummary(state.slug);
  const others = STATES.filter((item) => item.slug !== state.slug);

  return (
    <>
      <JsonLd data={[serviceLd(`GreenHR HRMS in ${state.name}`, describe(state.name, state.industries, cities.map((city) => city.name)), path, { type: 'State', name: state.name }), faqLd(state.faqs),
        breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'HRMS software', path: '/hrms-software' }, { name: state.name, path }])]} />

      <LocationHero photo={photoFor(state.photo)} chip={state.nativeName} title={`HRMS & payroll software in ${state.name}`}
        intro={`${state.name} payroll rules, face-verified attendance and one-click payroll for ${midSentence(state.industries[0])} and ${midSentence(state.industries[1])} businesses${cities.length ? ` in ${cities.map((city) => city.name).join(', ')}` : ''}.`}
        points={[pt.levies ? `${state.name} PT applied` : 'No PT to set up', 'Form A–D registers', 'Face & geo-fenced attendance']} aside={<Demo name="compliance" />}
        crumbs={[{ label: 'HRMS software', href: '/hrms-software' }, { label: state.name }]} />

      <Glance items={[
        { label: 'Key industries', value: state.industries.slice(0, 3).join(', '), icon: <Factory className="h-5 w-5" aria-hidden /> },
        { label: cities.length ? 'City pages' : 'Coverage', value: cities.length ? cities.map((city) => city.name).join(', ') : `All of ${state.name}`, icon: <Building2 className="h-5 w-5" aria-hidden /> },
        { label: 'Professional tax', value: pt.text, icon: <Receipt className="h-5 w-5" aria-hidden /> },
        { label: 'Local language', value: state.langName, icon: <Languages className="h-5 w-5" aria-hidden /> },
      ]} />

      {cities.length > 0 && (
        <section className="pt-20">
          <div className="wrap">
            <h2 className="h2 mb-8">GreenHR in {state.name}’s cities</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cities.map((city) => <PhotoCard key={city.slug} href={cityPath(city)} photo={photoFor(city.slug)} title={`HRMS in ${city.name}`} subtitle={city.industries.slice(0, 2).join(' · ')} badge={ptBadge(state.slug)} />)}
            </div>
          </div>
        </section>
      )}

      <section className="pt-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">HR in {state.name}</p>
            <h2 className="h2 mt-2">What makes HR in {state.name} different</h2>
            <p className="mt-5 leading-relaxed text-ink-soft">{state.intro}</p>
          </div>
          <div className="rounded-2xl border border-line bg-canvas p-6"><h3 className="text-sm font-semibold text-ink">Industries GreenHR is built for here</h3><div className="mt-3"><Chips items={state.industries} /></div></div>
        </div>
      </section>

      <NativeCard lang={LANG_TAG[state.lang]} langName={state.langName} title={state.nativeTitle} text={state.nativeText} place={state.nativeName} />
      <ComplianceBlock state={state} place={state.name} />
      <div className="bg-canvas"><FaqList faqs={state.faqs} title={`GreenHR in ${state.name}: FAQs`} /></div>

      <section className="py-16">
        <div className="wrap">
          <h2 className="h2 mb-6">HRMS in other states</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((item) => <a key={item.slug} href={statePath(item)} className="rounded-full border border-line px-4 py-2 text-sm text-ink-soft hover:border-brand hover:text-brand">{item.name}</a>)}
          </div>
        </div>
      </section>

      <LeadSection title={`Book a free GreenHR demo for your ${state.name} team`} />
    </>
  );
}
