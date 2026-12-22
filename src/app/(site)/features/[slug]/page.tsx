import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Demo } from '@/components/demos/Demo';
import { PayrollDeepDive } from '@/components/feature/PayrollDeepDive';
import { FeatureIcon } from '@/components/FeatureIcon';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { CtaButtons, Crumbs, FaqList, LinkGrid } from '@/components/Sections';
import { FEATURES, featureBySlug } from '@/lib/features';
import { INDUSTRIES } from '@/lib/industries';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd, mobileAppLd, softwareLd } from '@/lib/schema';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => FEATURES.map((item) => ({ slug: item.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const feature = featureBySlug((await params).slug);
  if (!feature) return {};
  const path = `/features/${feature.slug}`;
  return {
    title: { absolute: feature.title },
    description: feature.description,
    keywords: [feature.keyword, ...feature.keywords.filter((item) => item.toLowerCase() !== feature.keyword.toLowerCase())],
    alternates: { canonical: path },
    openGraph: og(/greenhr/i.test(feature.title) ? feature.title : `${feature.title} | GreenHR`, feature.description, path),
  };
}

export default async function FeaturePage({ params }: Props) {
  const feature = featureBySlug((await params).slug);
  if (!feature) notFound();
  const path = `/features/${feature.slug}`;
  const industries = INDUSTRIES.filter((item) => item.features.includes(feature.slug)).slice(0, 6);
  const others = FEATURES.filter((item) => item.slug !== feature.slug);

  return (
    <>
      <JsonLd data={[softwareLd(feature.description, path, feature.points.map((point) => point.title)), faqLd(feature.faqs), ...(feature.slug === 'employee-self-service-portal' ? mobileAppLd() : []),
        breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }, { name: feature.name, path }])]} />

      <section className="relative overflow-hidden bg-linear-to-b from-brand-soft via-white to-white">
        <div aria-hidden className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="wrap relative grid items-center gap-12 pt-8 pb-14 sm:pt-10 sm:pb-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Crumbs items={[{ label: 'Features', href: '/features' }, { label: feature.name }]} />
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-dark shadow-sm ring-1 ring-brand/15">
              <FeatureIcon name={feature.icon} className="h-3.5 w-3.5" /> GreenHR {feature.name}
            </p>
            <h1 className="h1 mt-4">{feature.h1}</h1>
            <p className="mt-5 text-lg text-ink-soft">{feature.intro}</p>
            <div className="mt-8"><CtaButtons demoHref="#demo" /></div>
          </div>
          <Demo name={feature.demo} />
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-10 max-w-2xl">What GreenHR {feature.name.toLowerCase()} does for you</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {feature.points.map((point) => (
              <div key={point.title} className="card hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5">
                <Check className="h-6 w-6 rounded-full bg-brand-soft p-1 text-brand" aria-hidden />
                <h3 className="mt-4 font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="wrap">
          <h2 className="h2 mb-10">How it works</h2>
          <ol className="grid gap-4 md:grid-cols-4">
            {feature.steps.map((step, index) => (
              <li key={step} className="relative rounded-2xl border border-line bg-white p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white shadow-lg shadow-brand/30">{index + 1}</span>
                <p className="mt-4 font-medium text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {feature.slug === 'payroll-software' && <PayrollDeepDive />}

      <FaqList faqs={feature.faqs} title={`${feature.name}: frequently asked questions`} />
      {industries.length > 0 && <LinkGrid title={`${feature.name} for your industry`} links={industries.map((item) => ({ href: `/hrms-for/${item.slug}`, label: `HRMS for ${item.name}` }))} />}
      <LinkGrid title="More GreenHR modules" links={others.map((item) => ({ href: `/features/${item.slug}`, label: item.name, text: item.short }))} />
      <LeadSection interest={feature.name} title={`See GreenHR ${feature.name.toLowerCase()} on your own data`} />
    </>
  );
}
