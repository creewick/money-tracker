import type { DateSpan } from '../analytics/DateSpan';
import { datesBetween } from '../dates/datesBetween';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { weekdayIndex } from '../dates/weekdayIndex';
import type { ChartMode } from '../periods/ChartMode';

const SUNDAY = 6;

export function pageDates(period: DateSpan, mode: ChartMode, last: string): string[] {
  const days = datesBetween(period.from, period.to);
  const picked = days.filter((date) => isDrawn(date, mode));
  const edges = [
    period.from,
    period.to,
    ...(last >= period.from && last <= period.to ? [last] : []),
  ];
  return [...new Set([...picked, ...edges])].sort();
}

function isDrawn(date: string, mode: ChartMode): boolean {
  if (mode === 'week' || mode === 'month') return true;
  if (mode === 'year') return date === lastDayOfMonth(monthOf(date));
  return weekdayIndex(date) === SUNDAY;
}
