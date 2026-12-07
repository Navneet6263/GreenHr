import { CalendarDays, Clock, FileSignature, MapPinned, Route, ScanFace, ShieldCheck, Smartphone, Target, Users, Wallet, type LucideIcon } from 'lucide-react';
import type { IconName } from '@/lib/features';

const ICONS: Record<IconName, LucideIcon> = {
  payroll: Wallet, face: ScanFace, geofence: MapPinned, attendance: Clock, leave: CalendarDays, compliance: ShieldCheck,
  pms: Target, offer: FileSignature, field: Route, ess: Smartphone, core: Users,
};

export function FeatureIcon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden />;
}
