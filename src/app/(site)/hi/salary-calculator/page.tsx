import { ToolPage, toolMetadata } from '@/components/tools/ToolPage';

export const metadata = toolMetadata('salary-calculator', 'hi');

export default function Page() {
  return <ToolPage slug="salary-calculator" lang="hi" />;
}
