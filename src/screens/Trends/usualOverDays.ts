import { DAY_FORMS } from '../../domain/format/DAY_FORMS';
import { NBSP } from '../../domain/format/NBSP';
import { plural } from '../../domain/format/plural';
import { USUAL_LABEL } from './TREND_TEXTS';

export function usualOverDays(days: number): string {
  return `${USUAL_LABEL} за ${String(days)}${NBSP}${plural(days, DAY_FORMS)}`;
}
