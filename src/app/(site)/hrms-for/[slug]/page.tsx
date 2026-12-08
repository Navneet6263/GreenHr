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
  `GreenHR HRMS for ${name}: payroll with PF, ESI and TDS, attendance, leave, employee app and more — built around how ${name.toLowerCase()} teams work. Start a free trial.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = industryBySlug((await params).slug);
  if (!industry) return {};
  const path = `/hrms-for/${industry.slug}`;
  return {
    title: `${headline(industry.keyword)}: HR & Payroll Software`,
    description: describe(industry.name),
    keywords: [industry.keyword, `HR software for ${industry.name.toLowerCase()}`, `payroll software for ${industry.name.toLowerCase()}`, `attendance software for ${industry.name.toLowerCase()}`],
    alternates: { canonical: path },
    openGraph: og(`HRMS for ${industry.name} | GreenHR`, describe(industry.name), path),
  };
}

export default async function IndustryPage({ params }: Props) {
  const industry = industryBySlug((await params).slug);
  if (!industry) notFound();
  const path = `/hrms-for/${industry.slug}`;
  const features = industry.features.map(featureBySlug).filter((item): item is Feature => Boolean(item));
  const others = INDUSTRIES.filter((item) => item.slug !== industry.slug);

  return (
    <>
      <JsonLd data={[faqLd(industry.faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/hrms-for' }, { name: industry.name, path }])]} />

      <PageHero crumbs={[{ label: 'Industries', href: '/hrms-for' }, { label: industry.name }]}
        eyebrow={{ icon: <IndustryIcon slug={industry.slug} className="h-3.5 w-3.5" />, text: `GreenHR for ${industry.name}` }}
        title={`HRMS for ${industry.name}`} subtitle={describe(industry.name)} points={features.slice(0, 3).map((item) => item.name)}
        actions={<CtaButtons demoHref="#demo" />} aside={features[0] && <Demo name={features[0].demo} />} />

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

      <div className="bg-canvas"><FaqList faqs={industry.faqs} title={`HRMS for ${industry.name}: FAQs`} /></div>
      <LinkGrid title="HRMS for other industries" links={others.map((item) => ({ href: `/hrms-for/${item.slug}`, label: `HRMS for ${item.name}` }))} />
      <LeadSection title={`GreenHR for ${industry.name.toLowerCase()}: book a free demo`} />
    </>
  );
}
