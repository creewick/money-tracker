import { dateParts } from '../../domain/dates/dateParts';
import { lastDayOfMonth } from '../../domain/dates/lastDayOfMonth';
import { DAY_FORMS } from '../../domain/format/DAY_FORMS';
import { NBSP } from '../../domain/format/NBSP';
import { plural } from '../../domain/format/plural';
import { USUAL_FOR_MONTH, USUAL_LABEL } from './TREND_TEXTS';

type Span = { month: string; days: number };

export function usualOverDays({ month, days }: Span): string {
  if (days >= dateParts(lastDayOfMonth(month)).day) return USUAL_FOR_MONTH;
  return `${USUAL_LABEL} за ${String(days)}${NBSP}${plural(days, DAY_FORMS)}`;
}
