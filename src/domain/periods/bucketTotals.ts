import type { DateSpan } from '../analytics/DateSpan';
import { datesBetween } from '../dates/datesBetween';

type ByDay = ReadonlyMap<string, number>;

export function bucketTotals(buckets: readonly DateSpan[], byDay: ByDay): number[] {
  return buckets.map((bucket) => Math.max(0, spanTotal(bucket, byDay)));
}

function spanTotal({ from, to }: DateSpan, byDay: ByDay): number {
  return datesBetween(from, to).reduce((sum, date) => sum + (byDay.get(date) ?? 0), 0);
}
