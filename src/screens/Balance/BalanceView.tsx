import type { BalanceForecast } from '../../domain/balance/BalanceForecast';
import { Page } from '../../ui/Page/Page';
import { BalanceChartSection } from './BalanceChartSection';
import { BalanceModeBar } from './BalanceModeBar';
import { ForecastTables } from './ForecastTables';
import { useBalanceView } from './useBalanceView';

export function BalanceView({ forecast }: { forecast: BalanceForecast }): React.JSX.Element {
  const view = useBalanceView(forecast);
  const controls = view.wide ? { start: <BalanceModeBar {...view} /> } : {};
  return (
    <Page title="Баланс" aside={<BalanceChartSection {...view} />} {...controls}>
      <ForecastTables {...view} />
    </Page>
  );
}
