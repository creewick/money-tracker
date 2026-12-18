import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';

export function trendsLast(last: string | null, month: string | null): string | null {
  if (last === null || month === null || month >= monthOf(last)) return last;
  return lastDayOfMonth(month);
}
