import type { DateSpan } from '../analytics/DateSpan';
import { datesBetween } from '../dates/datesBetween';
import { dayWeights } from './dayWeights';
import type { ForecastOperation } from './ForecastOperation';
import { ordinaryWeeks } from './ordinaryWeeks';
import { shareOf } from './shareOf';
import { spendingWeeks } from './spendingWeeks';
import { sumBy } from './sumBy';
import { weekdayProfile } from './weekdayProfile';

type Small = { profile: number[]; shares: Map<string, number> };
type Operations = readonly ForecastOperation[];

export function smallSpending(small: Operations, span: DateSpan): Small {
  const inSpan = small.filter((o) => o.date >= span.from && o.date <= span.to);
  const spent = sumBy(inSpan, (o) => [o.date, -o.amount]);
  const spend = new Map(datesBetween(span.from, span.to).map((d) => [d, spent.get(d) ?? 0]));
  const weights = dayWeights(ordinaryWeeks(spendingWeeks(span.from, span.to), spend));
  const weighted = inSpan.filter((o) => weights.has(o.date));
  const byCategory = sumBy(weighted, (o) => [o.categoryId, -o.amount * (weights.get(o.date) ?? 0)]);
  return { profile: weekdayProfile(weights, spend), shares: shareOf(byCategory) };
}
