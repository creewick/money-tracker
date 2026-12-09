import { weekdayOfSubject } from '../../domain/trends/weekdayOfSubject';
import { USUAL_LABEL } from './TREND_TEXTS';
import { WEEKDAY_SHORT } from './WEEKDAY_TEXTS';

export function usualOnWeekday(categoryId: string): string {
  const name = WEEKDAY_SHORT[weekdayOfSubject(categoryId) ?? 0] ?? '';
  return `${USUAL_LABEL} по ${name}`;
}
