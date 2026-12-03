import { MONTHS_GENITIVE } from './MONTHS_GENITIVE';
import { NBSP } from './NBSP';

export function formatDayMonth(isoDate: string): string {
  const [, month = '1', day = '1'] = isoDate.split('-');
  return `${String(Number(day))}${NBSP}${MONTHS_GENITIVE[Number(month) - 1] ?? ''}`;
}
