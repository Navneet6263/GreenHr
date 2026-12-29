import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Demo } from '@/components/demos/Demo';
import { IndustryIcon } from '@/components/IndustryIcon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { LeadSection } from '@/components/LeadSection';
import { CtaButtons, FaqList, LinkGrid } from '@/components/Sections';
import { featureBySlug, type Feature } from '@/lib/features';
import { INDUSTRIES, industryBySlug } from '@/lib/industries';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((item) => ({ slug: item.slug }));

/** 'HRMS for security agencies' → 'HRMS for Security Agencies' (keeps HRMS, IT, BPO in capitals; 'for' stays lower case). */
const headline = (text: string) => text.split(' ').map((word) => (word === 'for' || /[A-Z]{2,}/.test(word) ? word : word[0].toUpperCase() + word.slice(1))).join(' ');

const describe = (name: string) =>
  `GreenHR HRMS for ${name}: payroll with PF, ESI and TDS, attendance, leave, employee app and more, built around how ${name.toLowerCase()} teams work. Start a free trial.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = industryBySlug((await params).slug);
  if (!industry) return {};
  const path = `/hrms-for/${industry.slug}`;
  const { deep } = industry;
  const description = deep?.description ?? describe(industry.name);
  return {
    title: deep ? { absolute: deep.title } : `${headline(industry.keyword)}: HR & Payroll Software`,
    description,
    keywords: [industry.keyword, ...(deep?.keywords ?? []), `HR software for ${industry.name.toLowerCase()}`, `payroll software for ${industry.name.toLowerCase()}`, `attendance software for ${industry.name.toLowerCase()}`],
    alternates: { canonical: path },
    openGraph: og(deep?.title ?? `HRMS for ${industry.name} | GreenHR`, description, path),
  };
}

export default async function IndustryPage({ params }: Props) {
  const industry = industryBySlug((await params).slug);
  if (!industry) notFound();
  const path = `/hrms-for/${industry.slug}`;
  const features = industry.features.map(featureBySlug).filter((item): item is Feature => Boolean(item));
  const others = INDUSTRIES.filter((item) => item.slug !== industry.slug);
  const { deep } = industry;

  return (
    <>
      <JsonLd data={[faqLd(industry.faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/hrms-for' }, { name: industry.name, path }])]} />

      <PageHero crumbs={[{ label: 'Industries', href: '/hrms-for' }, { label: industry.name }]}
        eyebrow={{ icon: <IndustryIcon slug={industry.slug} className="h-3.5 w-3.5" />, text: `GreenHR for ${industry.name}` }}
        title={deep?.h1 ?? `HRMS for ${industry.name}`} subtitle={deep?.description ?? describe(industry.name)} points={features.slice(0, 3).map((item) => item.name)}
        actions={<CtaButtons demoHref="#demo" />} aside={features[0] && <Demo name={features[0].demo} />} />

      {deep && (
        <section className="pt-16">
          <div className="wrap">
            <div className="max-w-3xl">
              <p className="eyebrow">HR in {industry.name.toLowerCase()}</p>
              <h2 className="h2 mt-2">What HR really deals with in {industry.name.toLowerCase()}</h2>
              <p className="mt-5 leading-relaxed text-ink-soft">{deep.intro}</p>
            </div>
          </div>
        </section>
      )}

      <section className="py-14">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2 mb-5">HR challenges in {industry.name.toLowerCase()}</h2>
            <ul className="space-y-3">
              {industry.needs.map((need) => <li key={need} className="flex gap-3 text-ink"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />{need}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="h2 mb-5">GreenHR modules that help</h2>
            <div className="space-y-3">
              {features.map((item) => (
                <Link key={item.slug} href={`/features/${item.slug}`} className="card block hover:border-brand">
                  <p className="font-semibold text-ink">{item.name} →</p>
                  <p className="mt-1 text-sm text-ink-soft">{item.short}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {deep && (
        <section className="pb-20">
          <div className="wrap">
            <h2 className="h2 mb-8">{deep.workflowTitle}</h2>
            <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {deep.workflow.map((step, index) => {
                const feature = featureBySlug(step.feature);
                return (
                  <li key={step.title} className="relative flex flex-col rounded-2xl border border-line bg-white p-6">
                    <span aria-hidden className="absolute top-5 right-6 text-4xl font-bold text-brand/10">0{index + 1}</span>
                    <h3 className="pr-14 font-semibold text-ink">{step.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{step.text}</p>
                    {feature && <Link href={`/features/${feature.slug}`} className="mt-4 text-sm font-semibold text-brand">{feature.name} →</Link>}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      <div className="bg-canvas"><FaqList faqs={industry.faqs} title={`HRMS for ${industry.name}: FAQs`} /></div>
      <LinkGrid title="HRMS for other industries" links={others.map((item) => ({ href: `/hrms-for/${item.slug}`, label: `HRMS for ${item.name}` }))} />
      <LeadSection title={`GreenHR for ${industry.name.toLowerCase()}: book a free demo`} />
    </>
  );
}
