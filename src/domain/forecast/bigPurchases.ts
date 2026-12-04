import type { ForecastOperation } from './ForecastOperation';
import { groupBy } from './groupBy';
import { shareOf } from './shareOf';
import { typicalMonth } from './typicalMonth';

type Big = { perMonth: number; shares: Map<string, number> };

export function bigPurchases(big: readonly ForecastOperation[], months: readonly string[]): Big {
  const byCategory = groupBy(big, (o) => o.categoryId);
  const typical = new Map([...byCategory].map(([id, list]) => [id, typicalMonth(list, months)]));
  const kept = new Map([...typical].filter(([, value]) => value > 0));
  const perMonth = [...kept.values()].reduce((sum, value) => sum + value, 0);
  return { perMonth, shares: shareOf(kept) };
}
