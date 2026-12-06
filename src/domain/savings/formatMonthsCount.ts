import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import { formatMonthsValue } from './formatMonthsValue';

const FORMS = ['месяц', 'месяца', 'месяцев'] as const;
const FRACTION_FORM_COUNT = 2;

export function formatMonthsCount(months: number): string {
  const form = plural(Number.isInteger(months) ? months : FRACTION_FORM_COUNT, FORMS);
  return `${formatMonthsValue(months)}${NBSP}${form}`;
}
