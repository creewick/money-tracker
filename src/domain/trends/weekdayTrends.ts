import { dailySpending } from './dailySpending';
import { hiddenDays } from './hiddenDays';
import { recentDays } from './recentDays';
import type { Trend } from './Trend';
import type { TrendSources } from './TrendSources';
import { weekdayCandidate } from './weekdayCandidate';

export function weekdayTrends({ expenses, categories, frame }: TrendSources): Trend[] {
  const daily = dailySpending(expenses);
  const [first] = [...daily.keys()].sort();
  if (first === undefined) return [];
  const skipped = hiddenDays(expenses, categories);
  const days = recentDays(frame.lastDate).filter((day) => !skipped.has(day));
  const found = days.map((day) => weekdayCandidate(day, { daily, first, skipped }));
  const best = found.filter((t) => t !== null).sort((a, b) => b.impact - a.impact)[0];
  return best === undefined ? [] : [best];
}
