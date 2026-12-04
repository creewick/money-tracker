import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import type { BalanceTimeline } from './BalanceTimeline';

export function monthEndBalance(timeline: BalanceTimeline, month: string): number | null {
  const end = lastDayOfMonth(month);
  if (timeline.last >= end) return null;
  return timeline.forecast.get(end) ?? null;
}
