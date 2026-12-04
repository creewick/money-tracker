import type { DateSpan } from '../analytics/DateSpan';

export function headlineDate(period: DateSpan, last: string): string {
  return last >= period.from && last <= period.to ? last : period.to;
}
