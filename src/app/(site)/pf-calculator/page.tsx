import { ToolPage, toolMetadata } from '@/components/tools/ToolPage';

export const metadata = toolMetadata('pf-calculator');

export default function Page() {
  return <ToolPage slug="pf-calculator" />;
}
