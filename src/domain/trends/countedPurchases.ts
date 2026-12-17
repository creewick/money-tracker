import { purchasesUpTo } from './purchasesUpTo';
import type { Purchase } from './Purchase';
import type { Trend } from './Trend';
import { trendDay } from './trendDay';
import { TRENDS } from './TRENDS';
import type { TrendSources } from './TrendSources';

export function countedPurchases(trend: Trend, sources: TrendSources): Purchase[] | null {
  const { kind, categoryId, month, cutDay } = trend;
  if (categoryId === TRENDS.total) return purchasesUpTo(sources.expenses, month, cutDay);
  if (kind === 'income') return purchasesUpTo(sources.incomes, month, TRENDS.wholeMonth);
  if (kind !== 'weekday') return null;
  return sources.expenses.filter((p) => p.record.operation.date === trendDay(trend));
}
