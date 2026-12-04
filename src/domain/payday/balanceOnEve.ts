import type { BalanceTimeline } from '../balance/BalanceTimeline';
import { addDays } from '../dates/addDays';

export function balanceOnEve(timeline: BalanceTimeline, payday: string): number | null {
  const eve = addDays(payday, -1);
  if (eve <= timeline.last) return timeline.history.get(timeline.last) ?? null;
  return timeline.forecast.get(eve) ?? null;
}
