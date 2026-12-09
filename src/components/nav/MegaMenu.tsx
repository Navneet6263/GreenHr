import Link from 'next/link';
import { ArrowRight, ChevronDown, Gift } from 'lucide-react';
import { FeatureIcon } from '@/components/FeatureIcon';
import { IndustryIcon } from '@/components/IndustryIcon';
import { MENU, MENU_LINKS, type MenuGroup, type MenuLink, type MenuSection } from '@/lib/menu';
import { TRIAL_DAYS, TRIAL_URL } from '@/lib/site';
import { MenuCloser } from './MenuCloser';

// Desktop (xl+) mega menu. Pure CSS: opens on hover and on keyboard focus (focus-within), so it needs no JavaScript
// and every link is in the HTML for Google. The panel is positioned against the header's .wrap (relative).

/** How many columns the links inside one group use. */
const GROUP_COLS: Record<string, string> = {
  'HRMS for your industry': 'grid-cols-2',
  'Popular cities': 'grid-cols-2',
  States: 'grid-cols-3',
};
/** Width share of each group in a section. */
const SECTION_GRID: Record<string, string> = {
  features: 'grid-cols-3',
  industries: 'grid-cols-1',
  cities: 'grid-cols-[1fr_1.6fr]',
  tools: 'grid-cols-[1.5fr_1fr_1fr]',
};

function Item({ link }: { link: MenuLink }) {
  if (!link.text) {
    return <Link href={link.href} className="block rounded-lg px-2 py-1.5 text-sm text-ink-soft transition hover:bg-brand-soft hover:text-brand">{link.label}</Link>;
  }
  return (
    <Link href={link.href} className="group/item flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-brand-soft">
      {(link.icon || link.industry) && (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand transition group-hover/item:bg-brand group-hover/item:text-white">
          {link.icon ? <FeatureIcon name={link.icon} className="h-4 w-4" /> : <IndustryIcon slug={link.industry!} className="h-4 w-4" />}
        </span>
      )}
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink group-hover/item:text-brand">{link.label}</span>
        <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-ink-soft">{link.text}</span>
      </span>
    </Link>
  );
}

function Group({ group }: { group: MenuGroup }) {
  return (
    <div className="min-w-0">
      <p className="px-2.5 pb-2 text-[11px] font-semibold tracking-wider text-ink-soft uppercase">{group.title}</p>
      <div className={`grid gap-0.5 ${GROUP_COLS[group.title] ?? 'grid-cols-1'}`}>
        {group.links.map((link) => <Item key={link.href} link={link} />)}
      </div>
    </div>
  );
}

function Panel({ section }: { section: MenuSection }) {
  return (
    <div className="invisible absolute inset-x-0 top-full z-50 pt-2 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 group-data-closed/nav:invisible! group-data-closed/nav:opacity-0!">
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-navy/15">
        <div className={`grid gap-6 p-6 ${SECTION_GRID[section.key] ?? 'grid-cols-3'}`}>
          {section.groups.map((group) => <Group key={group.title} group={group} />)}
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line bg-canvas px-6 py-3.5 text-sm">
          <Link href={section.href} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:gap-2.5">{section.all}<ArrowRight className="h-4 w-4 transition-all" aria-hidden /></Link>
          <a href={TRIAL_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-ink-soft hover:text-brand" data-track="trial_click">
            <Gift className="h-4 w-4 text-accent" aria-hidden />Try every module free for {TRIAL_DAYS} days
          </a>
        </div>
      </div>
    </div>
  );
}

export function MegaMenu() {
  const [features, industries, cities, tools] = MENU;
  const order: (MenuSection | { href: string; label: string })[] = [features, MENU_LINKS[0], industries, cities, tools, MENU_LINKS[1]];
  return (
    <MenuCloser className="group/nav hidden h-full items-center gap-0.5 text-sm text-ink-soft xl:flex">
      {order.map((entry) => ('groups' in entry ? (
        <div key={entry.key} className="group flex h-full items-center">
          <Link href={entry.href} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 whitespace-nowrap transition group-hover:text-brand hover:text-brand">
            {entry.label}<ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" aria-hidden />
          </Link>
          <Panel section={entry} />
        </div>
      ) : (
        <Link key={entry.href} href={entry.href} className="rounded-lg px-2.5 py-2 whitespace-nowrap transition hover:text-brand">{entry.label}</Link>
      )))}
    </MenuCloser>
  );
}
