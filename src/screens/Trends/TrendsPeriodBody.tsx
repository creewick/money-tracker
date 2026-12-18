import type { Period } from '../../domain/period/Period';
import { TrendsMonthBody } from './TrendsMonthBody';
import { YearTrends } from './YearTrends';

export function TrendsPeriodBody({ period }: { period: Period | null }): React.JSX.Element {
  if (period?.kind === 'year') return <YearTrends key={period.id} year={period.id} />;
  return <TrendsMonthBody key={period?.id} />;
}
