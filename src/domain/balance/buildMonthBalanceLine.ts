import { datesBetween } from '../dates/datesBetween';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import type { BalanceTimeline } from './BalanceTimeline';
import type { MonthBalanceLine } from './MonthBalanceLine';

export function buildMonthBalanceLine(timeline: BalanceTimeline, month: string): MonthBalanceLine {
  const dates = datesBetween(`${month}-01`, lastDayOfMonth(month));
  const { last, history, forecast } = timeline;
  return {
    fact: dates.map((date) => (date <= last ? (history.get(date) ?? null) : null)),
    forecast: dates.map((date) =>
      date === last ? (history.get(date) ?? null) : (forecast.get(date) ?? null),
    ),
  };
}
