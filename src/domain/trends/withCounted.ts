import { recordId } from '../search/recordId';
import { countedPurchases } from './countedPurchases';
import type { Trend } from './Trend';
import type { TrendSources } from './TrendSources';

export function withCounted(trend: Trend, sources: TrendSources): Trend {
  const counted = countedPurchases(trend, sources);
  if (counted === null) return trend;
  return { ...trend, counted: counted.map((p) => recordId(p.record)) };
}
