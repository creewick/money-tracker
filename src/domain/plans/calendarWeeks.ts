import { datesBetween } from '../dates/datesBetween';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { weekdayIndex } from '../dates/weekdayIndex';

const DAYS_IN_WEEK = 7;

export function calendarWeeks(month: string): (string | null)[][] {
  const first = `${month}-01`;
  const lead: (string | null)[] = Array.from({ length: weekdayIndex(first) }, () => null);
  const cells = [...lead, ...datesBetween(first, lastDayOfMonth(month))];
  const weeks = Math.ceil(cells.length / DAYS_IN_WEEK);
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: DAYS_IN_WEEK }, (__, d) => cells[w * DAYS_IN_WEEK + d] ?? null),
  );
}
