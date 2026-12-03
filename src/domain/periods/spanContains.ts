import type { DateSpan } from '../analytics/DateSpan';

export function spanContains({ from, to }: DateSpan, date: string): boolean {
  return date >= from && date <= to;
}
