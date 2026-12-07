import { ComplianceDemo } from './ComplianceDemo';
import { FaceDemo } from './FaceDemo';
import { FieldDemo } from './FieldDemo';
import { GeoFenceDemo } from './GeoFenceDemo';
import { LeaveDemo } from './LeaveDemo';
import { OfferDemo } from './OfferDemo';
import { PayrollDemo } from './PayrollDemo';
import { PmsDemo } from './PmsDemo';

export type DemoName = 'face' | 'geofence' | 'field' | 'payroll' | 'leave' | 'pms' | 'compliance' | 'offer';

const DEMOS: Record<DemoName, (props: { className?: string }) => React.ReactElement> = {
  face: FaceDemo,
  geofence: GeoFenceDemo,
  field: FieldDemo,
  payroll: PayrollDemo,
  leave: LeaveDemo,
  pms: PmsDemo,
  compliance: ComplianceDemo,
  offer: OfferDemo,
};

/** CSS-only animated product demo (no JavaScript). Fixed 360px tall, fluid width; works from 320px up. */
export function Demo({ name, className }: { name: DemoName; className?: string }) {
  const Component = DEMOS[name];
  return <Component className={className} />;
}
