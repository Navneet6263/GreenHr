import { ToolPage, toolMetadata } from '@/components/tools/ToolPage';

export const metadata = toolMetadata('esi-calculator', 'hi');

export default function Page() {
  return <ToolPage slug="esi-calculator" lang="hi" />;
}
