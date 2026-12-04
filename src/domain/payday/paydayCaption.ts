import { weekdayIndex } from '../dates/weekdayIndex';
import { formatDayMonth } from '../format/formatDayMonth';
import { WEEKDAYS_SHORT } from '../format/WEEKDAYS_SHORT';

const SUNDAY_FIRST_SHIFT = 1;
const DAYS_IN_WEEK = WEEKDAYS_SHORT.length;

export function paydayCaption(date: string): string {
  const weekday = WEEKDAYS_SHORT[(weekdayIndex(date) + SUNDAY_FIRST_SHIFT) % DAYS_IN_WEEK] ?? '';
  return `${formatDayMonth(date)}, ${weekday}`;
}
