import { habitTrends } from './habitTrends';
import { spendingTrends } from './spendingTrends';
import type { Trend } from './Trend';
import type { TrendSources } from './TrendSources';

export function categoryTrends({ purchases, frame, regular }: TrendSources): Trend[] {
  return [...spendingTrends(purchases, frame), ...habitTrends(purchases, frame, regular)];
}
