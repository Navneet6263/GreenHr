import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Camera, Check } from 'lucide-react';
import { FeatureIcon } from '@/components/FeatureIcon';
import { CtaButtons } from '@/components/Sections';
import { featureBySlug } from '@/lib/features';
import type { CityPhoto } from '@/lib/locations/photos';
import type { Challenge } from '@/lib/locations/types';

/** The landmark sets the scene in the background; the product (headline, selling points, live demo) is always in front. */
export function LocationHero({ photo, crumbs, chip, title, intro, points, aside }: {
  photo?: CityPhoto; crumbs: { label: string; href?: string }[]; chip: string; title: string; intro: string; points: string[]; aside?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Sits under a 90% navy overlay, so a smaller file looks the same and loads much faster (LCP on phones). */}
      {photo && <Image src={photo.src} alt={photo.alt} fill priority fetchPriority="high" sizes="(max-width: 768px) 50vw, 75vw" className="-z-20 object-cover" />}
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/55" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy to-transparent" />
      <div className="wrap grid items-center gap-12 pt-10 pb-28 sm:pt-14 sm:pb-36 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((item) => <span key={item.label}> / {item.href ? <Link href={item.href} className="hover:text-white">{item.label}</Link> : <span className="text-white">{item.label}</span>}</span>)}
          </nav>
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-1 text-sm text-teal-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden />GreenHR · {chip}
          </p>
          <h1 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base text-white/80 sm:text-lg">{intro}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/90">
            {points.map((point) => <li key={point} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-teal-300" aria-hidden />{point}</li>)}
          </ul>
          <div className="mt-8"><CtaButtons dark demoHref="#demo" /></div>
        </div>
        {aside && <div className="hidden text-ink lg:block">{aside}</div>}
      </div>
      {photo && <PhotoCredit photo={photo} />}
    </section>
  );
}

/** Licence credit required by CC BY / CC BY-SA. */
export function PhotoCredit({ photo }: { photo: CityPhoto }) {
  return (
    <p className="absolute right-3 bottom-2 flex max-w-[90%] items-center gap-1 truncate text-[10px] text-white/60">
      <Camera className="h-3 w-3 shrink-0" aria-hidden />
      <a href={photo.sourceUrl} rel="nofollow noopener" target="_blank" className="truncate hover:text-white">{photo.landmark} · {photo.author}</a>
      · <a href={photo.licenseUrl} rel="nofollow noopener license" target="_blank" className="hover:text-white">{photo.license}</a>
    </p>
  );
}

/** Fact cards that overlap the bottom of the hero. */
export function Glance({ items }: { items: { label: string; value: React.ReactNode; icon: React.ReactNode }[] }) {
  return (
    <div className="wrap relative z-10 -mt-16 sm:-mt-20">
      <dl className="grid gap-3 rounded-2xl border border-line bg-white p-3 shadow-2xl shadow-navy/10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex gap-3 rounded-xl p-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">{item.icon}</span>
            <div className="min-w-0"><dt className="text-[11px] font-semibold tracking-wider text-ink-soft uppercase">{item.label}</dt><dd className="mt-0.5 text-sm font-medium text-ink">{item.value}</dd></div>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The local-language section: large native script, set in its own lang for screen readers and search engines. */
export function NativeCard({ lang, langName, title, text, place }: { lang: string; langName: string; title: string; text: string; place: string }) {
  return (
    <section className="py-16">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-dark via-brand to-teal-500 p-8 text-white shadow-xl shadow-brand/20 sm:p-12">
          <div aria-hidden className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full border-40 border-white/10" />
          <p className="text-xs font-semibold tracking-widest text-white/70 uppercase">{place} · {langName}</p>
          <div lang={lang} className="relative mt-4 max-w-3xl">
            <p className="text-2xl leading-snug font-semibold sm:text-3xl">{title}</p>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChallengeGrid({ title, challenges }: { title: string; challenges: Challenge[] }) {
  return (
    <section className="bg-canvas py-20">
      <div className="wrap">
        <h2 className="h2 mb-10 max-w-2xl">{title}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {challenges.map((challenge, index) => {
            const feature = featureBySlug(challenge.feature);
            return (
              <article key={challenge.title} className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5">
                <span aria-hidden className="absolute top-5 right-6 text-5xl font-bold text-ink/5">0{index + 1}</span>
                {feature && <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><FeatureIcon name={feature.icon} /></span>}
                <h3 className="mt-5 text-lg font-semibold text-ink">{challenge.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{challenge.text}</p>
                {feature && <Link href={`/features/${feature.slug}`} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">GreenHR {feature.name} <ArrowRight className="h-4 w-4" aria-hidden /></Link>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Photo card linking to a city or state page. */
export function PhotoCard({ href, photo, title, subtitle, badge }: { href: string; photo?: CityPhoto; title: string; subtitle?: string; badge?: string }) {
  return (
    <Link href={href} className="reveal group relative block aspect-4/3 overflow-hidden rounded-2xl bg-navy ring-1 ring-line">
      {photo && <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />}
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy via-navy/45 to-navy/10" />
      {badge && <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand-dark shadow"><Check className="h-3 w-3" aria-hidden />{badge}</span>}
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <p className="font-semibold">{title}</p>
        {subtitle && <p className="mt-0.5 text-xs text-white/75">{subtitle}</p>}
        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-teal-300 opacity-90 group-hover:opacity-100">See GreenHR here <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" aria-hidden /></p>
      </div>
    </Link>
  );
}

export function Chips({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink">{item}</li>)}</ul>;
}
