import type { DateSpan } from '../analytics/DateSpan';
import type { ChartMode } from '../periods/ChartMode';
import type { BalancePoint } from './BalancePoint';
import { findBalancePoint } from './findBalancePoint';
import type { BalanceTimeline } from './BalanceTimeline';
import { pageDates } from './pageDates';

export function balancePagePoints(
  timeline: BalanceTimeline,
  period: DateSpan,
  mode: ChartMode,
): BalancePoint[] {
  return pageDates(period, mode, timeline.last)
    .map((date) => findBalancePoint(timeline, date))
    .filter((point) => point !== null);
}
