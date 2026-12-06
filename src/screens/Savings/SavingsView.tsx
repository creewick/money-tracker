import { Page } from '../../ui/Page/Page';
import { SavingsBody } from './SavingsBody';
import { SavingsChartSection } from './SavingsChartSection';
import type { SavingsInput } from './SavingsInput';
import { SavingsSpanBar } from './SavingsSpanBar';
import { useSavingsView } from './useSavingsView';

export function SavingsView({ input }: { input: SavingsInput }): React.JSX.Element {
  const view = useSavingsView(input);
  const controls = view.wide ? { start: <SavingsSpanBar {...view} /> } : {};
  return (
    <Page title="Накопления" aside={<SavingsChartSection {...view} />} {...controls}>
      <SavingsBody input={input} />
    </Page>
  );
}
