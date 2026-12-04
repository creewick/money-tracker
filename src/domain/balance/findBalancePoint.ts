import type { BalancePoint } from './BalancePoint';
import type { BalanceTimeline } from './BalanceTimeline';

export function findBalancePoint(timeline: BalanceTimeline, date: string): BalancePoint | null {
  const known = date <= timeline.last;
  const value = (known ? timeline.history : timeline.forecast).get(date);
  return value === undefined ? null : { date, value, forecast: !known };
}
