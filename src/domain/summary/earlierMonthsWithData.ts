import { addMonths } from '../dates/addMonths';
import type { StatementOperation } from '../statement/StatementOperation';
import { USUAL_SPAN } from './USUAL_SPAN';

export function earlierMonthsWithData(
  operations: readonly StatementOperation[],
  month: string,
): string[] {
  return Array.from({ length: USUAL_SPAN.months }, (_, index) =>
    addMonths(month, -(index + 1)),
  ).filter((earlier) => operations.some((o) => o.date.startsWith(earlier)));
}
