import { addMonths } from '../dates/addMonths';
import { MONTHS_IN_SPAN } from './MONTHS_IN_SPAN';
import type { MonthSpan } from './MonthSpan';

export function pageMonths(from: string, span: MonthSpan): string[] {
  return Array.from({ length: MONTHS_IN_SPAN[span] }, (_, index) => addMonths(from, index));
}
