import { ToolPage, toolMetadata } from '@/components/tools/ToolPage';

export const metadata = toolMetadata('gratuity-calculator', 'hi');

export default function Page() {
  return <ToolPage slug="gratuity-calculator" lang="hi" />;
}
