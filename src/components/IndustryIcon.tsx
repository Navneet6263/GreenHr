import { Building, Factory, GraduationCap, HardHat, Headset, Hospital, Laptop, Rocket, ShieldCheck, ShoppingBag, Truck, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  manufacturing: Factory, 'it-companies': Laptop, hospitals: Hospital, 'schools-colleges': GraduationCap, retail: ShoppingBag,
  logistics: Truck, 'security-facility-services': ShieldCheck, construction: HardHat, 'bpo-call-centres': Headset, 'startups-smes': Rocket,
};

export function IndustryIcon({ slug, className = 'h-5 w-5' }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Building;
  return <Icon className={className} aria-hidden />;
}
