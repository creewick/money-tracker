import type { Trend } from '../../domain/trends/Trend';
import { USUAL_LABEL } from './TREND_TEXTS';
import { usualOnWeekday } from './usualOnWeekday';
import { usualOverDays } from './usualOverDays';
import { WHOLE_MONTH_KINDS } from './WHOLE_MONTH_KINDS';

export function usualLabel({ kind, categoryId, month, cutDay }: Trend): string {
  if (kind === 'weekday') return usualOnWeekday(categoryId);
  return WHOLE_MONTH_KINDS.has(kind) ? USUAL_LABEL : usualOverDays({ month, days: cutDay });
}
