import { categoryTrends } from './categoryTrends';
import { incomeTrends } from './incomeTrends';
import { merchantTrends } from './merchantTrends';
import { savingsTrends } from './savingsTrends';
import type { Trend } from './Trend';
import type { TrendSources } from './TrendSources';
import { weekdayTrends } from './weekdayTrends';

export function collectTrends(sources: TrendSources): Trend[] {
  return [
    ...categoryTrends(sources),
    ...merchantTrends(sources),
    ...incomeTrends(sources),
    ...savingsTrends(sources),
    ...weekdayTrends(sources),
  ];
}
