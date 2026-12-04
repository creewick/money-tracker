import { dateParts } from '../dates/dateParts';
import { weekdayIndex } from '../dates/weekdayIndex';
import { formatDayMonth } from '../format/formatDayMonth';
import { NBSP } from '../format/NBSP';
import { WEEKDAYS_FULL } from '../format/WEEKDAYS_FULL';
import { WEEKDAYS_ON } from '../format/WEEKDAYS_ON';
import type { Payday } from './Payday';
import { paydayShift } from './paydayShift';

export function paydayWhen(payday: Payday, today: string): string {
  const names = payday.days === 0 ? WEEKDAYS_FULL : WEEKDAYS_ON;
  const weekday = names[weekdayIndex(payday.date)] ?? '';
  const { year } = dateParts(payday.date);
  const yearTail = year === dateParts(today).year ? '' : `${NBSP}${String(year)}`;
  const day = `${formatDayMonth(payday.date)}${yearTail}`;
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}, ${day}${paydayShift(payday)}`;
}
