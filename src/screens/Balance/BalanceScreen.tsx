import { useBalanceForecast } from '../../state/useBalanceForecast';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { BalanceView } from './BalanceView';

const NO_DATA = 'Загрузите выписку, чтобы увидеть баланс и прогноз';

export function BalanceScreen(): React.JSX.Element {
  const forecast = useBalanceForecast();
  if (forecast !== null) return <BalanceView forecast={forecast} />;
  return <Page title="Баланс">{<Placeholder text={NO_DATA} />}</Page>;
}
