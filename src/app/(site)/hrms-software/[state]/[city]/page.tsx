import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Building2, Factory, Languages, Receipt } from 'lucide-react';
import { Demo } from '@/components/demos/Demo';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { ComplianceBlock } from '@/components/location/ComplianceBlock';
import { ChallengeGrid, Chips, Glance, LocationHero, NativeCard, PhotoCard } from '@/components/location/LocationParts';
import { FaqList } from '@/components/Sections';
import { featureBySlug } from '@/lib/features';
import { CITIES, LANG_TAG, citiesIn, cityBySlug, cityPath, photoFor, ptBadge, ptSummary, stateBySlug, statePath, midSentence } from '@/lib/locations';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd, serviceLd } from '@/lib/schema';

type Props = { params: Promise<{ state: string; city: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CITIES.map((city) => ({ state: city.state, city: city.slug }));

async function load(params: Props['params']) {
  const { state: stateSlug, city: citySlug } = await params;
  const city = cityBySlug(citySlug);
  const state = stateBySlug(stateSlug);
  return city && state && city.state === state.slug ? { city, state } : null;
}

const describe = (name: string, industries: string[], ptLevies: boolean) =>
  `HRMS and payroll software for ${name} businesses in ${industries.slice(0, 2).map(midSentence).join(' and ')}: face and geo-fenced attendance, leave rules, one-click payroll with PF, ESIC${ptLevies ? ', PT' : ''} and TDS. Book a free demo.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { city, state } = found;
  const path = cityPath(city);
  const title = `HRMS Software in ${city.name}: HR & Payroll | GreenHR`;
  const description = describe(city.name, city.industries, ptSummary(state.slug).levies);
  const photo = photoFor(city.slug);
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    keywords: [`HRMS software in ${city.name}`, `payroll software ${city.name}`, `HR software ${city.name}`, `attendance software ${city.name}`, `face attendance app ${city.name}`,
      ...city.hubs.slice(0, 2).map((hub) => `HR software ${hub}`), `${city.nativeName} HRMS`],
    openGraph: { ...og(title, description, path), ...(photo ? { images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }] } : {}) },
  };
}

export default async function CityPage({ params }: Props) {
  const found = await load(params);
  if (!found) notFound();
  const { city, state } = found;
  const path = cityPath(city);
  const pt = ptSummary(state.slug);
  // Hero shows the first challenge's module; "See it work" shows the second, so the page never repeats a demo.
  const hero = featureBySlug(city.challenges[0].feature);
  const lead = featureBySlug(city.challenges[1].feature);
  const around = [...city.nearby, ...citiesIn(state.slug).map((item) => item.slug)].filter((slug, index, list) => slug !== city.slug && list.indexOf(slug) === index)
    .map(cityBySlug).filter((item) => item !== undefined).slice(0, 4);
  const description = describe(city.name, city.industries, pt.levies);

  return (
    <>
      <JsonLd data={[serviceLd(`GreenHR HRMS in ${city.name}`, description, path, { type: 'City', name: city.name, state: state.name }), faqLd(city.faqs),
        breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'HRMS software', path: '/hrms-software' }, { name: state.name, path: statePath(state) }, { name: city.name, path }])]} />

      <LocationHero photo={photoFor(city.slug)} chip={`${city.nativeName} · ${state.name}`} title={`HRMS & payroll software for ${city.name} businesses`}
        intro={`Face-verified attendance, leave and one-click payroll for ${midSentence(city.industries[0])} and ${midSentence(city.industries[1])} teams — from ${city.hubs[0]} to ${city.hubs[1]}.`}
        points={['Face & geo-fenced attendance', 'One-click payroll', pt.levies ? `${state.name} PT applied` : 'PF · ESIC · TDS ready']}
        aside={hero && <Demo name={hero.demo} />}
        crumbs={[{ label: 'HRMS software', href: '/hrms-software' }, { label: state.name, href: statePath(state) }, { label: city.name }]} />

      <Glance items={[
        { label: 'Key industries', value: city.industries.slice(0, 3).join(', '), icon: <Factory className="h-5 w-5" aria-hidden /> },
        { label: 'Business hubs', value: city.hubs.slice(0, 3).join(', '), icon: <Building2 className="h-5 w-5" aria-hidden /> },
        { label: 'Professional tax', value: pt.text, icon: <Receipt className="h-5 w-5" aria-hidden /> },
        { label: 'Local language', value: state.langName, icon: <Languages className="h-5 w-5" aria-hidden /> },
      ]} />

      <section className="pt-20 pb-6">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">HR in {city.name}</p>
            <h2 className="h2 mt-2">Why {city.name} needs HR software that fits how it works</h2>
            <p className="mt-5 leading-relaxed text-ink-soft">{city.intro}</p>
          </div>
          <div className="space-y-8 rounded-2xl border border-line bg-canvas p-6">
            <div><h3 className="text-sm font-semibold text-ink">Industries GreenHR is built for here</h3><div className="mt-3"><Chips items={city.industries} /></div></div>
            <div><h3 className="text-sm font-semibold text-ink">Where {city.name} works</h3><div className="mt-3"><Chips items={city.hubs} /></div></div>
          </div>
        </div>
      </section>

      <ChallengeGrid title={`HR problems ${city.name} teams hand over to GreenHR`} challenges={city.challenges} />

      {lead && (
        <section className="py-20">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">See it work</p>
              <h2 className="h2 mt-2">{lead.h1}</h2>
              <p className="mt-4 text-ink-soft">{lead.intro}</p>
              <Link href={`/features/${lead.slug}`} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">Explore {lead.name.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
            <Demo name={lead.demo} />
          </div>
        </section>
      )}

      <NativeCard lang={LANG_TAG[state.lang]} langName={state.langName} title={city.nativeTitle} text={city.nativeText} place={city.nativeName} />
      <ComplianceBlock state={state} place={city.name} />
      <div className="bg-canvas"><FaqList faqs={city.faqs} title={`GreenHR in ${city.name}: FAQs`} /></div>

      {around.length > 0 && (
        <section className="py-20">
          <div className="wrap">
            <h2 className="h2 mb-8">HRMS in nearby cities</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {around.map((item) => <PhotoCard key={item.slug} href={cityPath(item)} photo={photoFor(item.slug)} title={`HRMS in ${item.name}`} subtitle={item.industries.slice(0, 2).join(' · ')} badge={ptBadge(item.state)} />)}
            </div>
          </div>
        </section>
      )}

      <LeadSection title={`Book a free GreenHR demo for your ${city.name} team`} />
    </>
  );
}
