import { daysBetween } from '../dates/daysBetween';
import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';

const DAY_FORMS = ['день', 'дня', 'дней'] as const;

export function daysAheadText(today: string, date: string): string {
  const days = daysBetween(today, date);
  if (days <= 0) return 'сегодня';
  if (days === 1) return 'завтра';
  return `через${NBSP}${String(days)}${NBSP}${plural(days, DAY_FORMS)}`;
}
