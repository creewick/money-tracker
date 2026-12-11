import { MONTHS_GENITIVE } from './MONTHS_GENITIVE';
import { MONTHS_SHORT } from './MONTHS_SHORT';
import { NBSP } from './NBSP';
import { WEEKDAYS_SHORT } from './WEEKDAYS_SHORT';

function shortMonth(index: number): string {
  const short = MONTHS_SHORT[index] ?? '';
  return short === MONTHS_GENITIVE[index] ? short : `${short}.`;
}

function capitalized(word: string): string {
  return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
}

export function formatShortDate(isoDate: string): string {
  const [, month = '1', day = '1'] = isoDate.split('-');
  const weekday = WEEKDAYS_SHORT[new Date(`${isoDate}T00:00:00Z`).getUTCDay()] ?? '';
  return `${capitalized(weekday)}, ${String(Number(day))}${NBSP}${shortMonth(Number(month) - 1)}`;
}
