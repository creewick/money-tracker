import { Page } from '../../ui/Page/Page';
import { TrendsPeriodBody } from './TrendsPeriodBody';
import { trendsCenter } from './trendsCenter';
import { useTrendsChoice } from './useTrendsChoice';

export function TrendsScreen(): React.JSX.Element {
  const choice = useTrendsChoice();
  return (
    <Page title="Тренды" center={trendsCenter(choice)} snug>
      <TrendsPeriodBody period={choice?.period ?? null} />
    </Page>
  );
}
