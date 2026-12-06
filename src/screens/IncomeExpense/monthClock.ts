import { lastDayOfMonth } from '../../domain/dates/lastDayOfMonth';
import { monthOf } from '../../domain/dates/monthOf';

export function monthClock(month: string, today: string): { current: boolean; asOf: string } {
  const current = month === monthOf(today);
  return { current, asOf: current ? today : lastDayOfMonth(month) };
}
