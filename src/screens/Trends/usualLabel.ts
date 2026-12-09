import type { Trend } from '../../domain/trends/Trend';
import { weekdayOfSubject } from '../../domain/trends/weekdayOfSubject';
import { USUAL_LABEL } from './TREND_TEXTS';
import { USUAL_ON_WEEKDAYS } from './WEEKDAY_TEXTS';

export function usualLabel({ kind, categoryId }: Trend): string {
  if (kind !== 'weekday') return USUAL_LABEL;
  return USUAL_ON_WEEKDAYS[weekdayOfSubject(categoryId) ?? 0] ?? USUAL_LABEL;
}
