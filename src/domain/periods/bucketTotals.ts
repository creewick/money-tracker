import type { DateSpan } from '../analytics/DateSpan';
import { datesBetween } from '../dates/datesBetween';

export function bucketTotals(
  buckets: readonly DateSpan[],
  byDay: ReadonlyMap<string, number>,
): number[] {
  return buckets.map(({ from, to }) =>
    datesBetween(from, to).reduce((sum, date) => sum + (byDay.get(date) ?? 0), 0),
  );
}
