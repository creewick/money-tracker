import { addMonths } from '../dates/addMonths';
import { yearOf } from '../dates/yearOf';
import { formatMonthName } from '../format/formatMonthName';
import { MONTHS_IN_SPAN } from './MONTHS_IN_SPAN';
import type { MonthSpan } from './MonthSpan';

export function monthSpanLabel(from: string, span: MonthSpan): string {
  if (span === 'year') return yearOf(from);
  const last = addMonths(from, MONTHS_IN_SPAN[span] - 1);
  return `${formatMonthName(from)} – ${formatMonthName(last).toLowerCase()} ${yearOf(last)}`;
}
