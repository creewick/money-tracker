import { daysBetween } from '../dates/daysBetween';
import type { OperationRecord } from '../search/OperationRecord';
import type { MonthCoverage } from './MonthCoverage';
import { monthDates } from './monthDates';

type Records = readonly OperationRecord[];

export function measureCoverage(records: Records, month: string): MonthCoverage | null {
  const dates = monthDates(records, month);
  const [from] = dates;
  const to = dates.at(-1);
  if (from === undefined || to === undefined) return null;
  return { to, days: daysBetween(from, to) + 1 };
}
