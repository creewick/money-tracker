import type { DateSpan } from '../analytics/DateSpan';
import { addDays } from '../dates/addDays';
import { datesBetween } from '../dates/datesBetween';
import type { ChartMode } from './ChartMode';
import { periodEnd } from './periodEnd';
import { periodStart } from './periodStart';

export function periodBuckets(period: DateSpan, mode: ChartMode): DateSpan[] {
  if (mode === 'week' || mode === 'month') return dayBuckets(period);
  return unitBuckets(period, mode === 'year' ? 'month' : 'week');
}

function dayBuckets({ from, to }: DateSpan): DateSpan[] {
  return datesBetween(from, to).map((date) => ({ from: date, to: date }));
}

function unitBuckets(period: DateSpan, unit: ChartMode): DateSpan[] {
  const buckets: DateSpan[] = [];
  for (let from = period.from; from <= period.to;) {
    const end = periodEnd(periodStart(from, unit), unit);
    buckets.push({ from, to: end < period.to ? end : period.to });
    from = addDays(end, 1);
  }
  return buckets;
}
