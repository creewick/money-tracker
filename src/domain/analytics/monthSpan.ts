import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import type { DateSpan } from './DateSpan';

const DAY_DIGITS = 2;

export function monthSpan(month: string, days: number): DateSpan {
  const to = `${month}-${String(days).padStart(DAY_DIGITS, '0')}`;
  const last = lastDayOfMonth(month);
  return { from: `${month}-01`, to: to < last ? to : last };
}
