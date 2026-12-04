import { dateParts } from '../dates/dateParts';
import { formatDayMonth } from './formatDayMonth';
import { NBSP } from './NBSP';

export function formatFullDate(isoDate: string): string {
  return `${formatDayMonth(isoDate)}${NBSP}${String(dateParts(isoDate).year)}`;
}
