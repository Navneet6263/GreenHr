import { ToolPage, toolMetadata } from '@/components/tools/ToolPage';

export const metadata = toolMetadata('esi-calculator');

export default function Page() {
  return <ToolPage slug="esi-calculator" />;
}
