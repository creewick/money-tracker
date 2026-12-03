import { yearOf } from '../dates/yearOf';
import { formatDayMonth } from './formatDayMonth';
import { WEEKDAYS_SHORT } from './WEEKDAYS_SHORT';

export function formatDayHeader(date: string, today: string): string {
  const weekday = WEEKDAYS_SHORT[new Date(`${date}T00:00:00Z`).getUTCDay()] ?? '';
  const year = yearOf(date) === yearOf(today) ? '' : ` ${yearOf(date)}`;
  return `${formatDayMonth(date)}${year}, ${weekday}`;
}
