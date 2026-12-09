import { dailySpending } from './dailySpending';
import { habitPurchases } from './habitPurchases';
import { recentDays } from './recentDays';
import type { Trend } from './Trend';
import type { TrendSources } from './TrendSources';
import { weekdayCandidate } from './weekdayCandidate';

export function weekdayTrends({ purchases, frame, regular }: TrendSources): Trend[] {
  const daily = dailySpending(habitPurchases(purchases, regular));
  const [first] = [...daily.keys()].sort();
  if (first === undefined) return [];
  const found = recentDays(frame.lastDate).map((day) => weekdayCandidate(day, { daily, first }));
  const best = found.filter((t) => t !== null).sort((a, b) => b.impact - a.impact)[0];
  return best === undefined ? [] : [best];
}
