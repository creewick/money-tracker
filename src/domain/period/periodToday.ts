import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import type { Period } from './Period';

export function periodToday({ kind, id }: Period, today: string): string {
  if (kind === 'year' || monthOf(today) === id) return today;
  return lastDayOfMonth(id);
}
