import { ToolPage, toolMetadata } from '@/components/tools/ToolPage';

export const metadata = toolMetadata('pf-calculator', 'hi');

export default function Page() {
  return <ToolPage slug="pf-calculator" lang="hi" />;
}
