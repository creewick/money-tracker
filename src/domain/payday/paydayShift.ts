import { daysBetween } from '../dates/daysBetween';
import { DAY_FORMS } from '../format/DAY_FORMS';
import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import type { Payday } from './Payday';

export function paydayShift({ date, usualDate }: Payday): string {
  if (usualDate === null) return '';
  const days = daysBetween(date, usualDate);
  const span = days === 1 ? 'день' : `${String(days)}${NBSP}${plural(days, DAY_FORMS)}`;
  return `, на${NBSP}${span} раньше обычного`;
}
