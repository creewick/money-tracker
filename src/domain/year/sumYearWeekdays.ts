import type { Category } from '../categories/Category';
import { spentAmount } from '../categories/spentAmount';
import { weekdayIndex } from '../dates/weekdayIndex';
import { yearOf } from '../dates/yearOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import { WEEK_LENGTH } from './WEEK_LENGTH';

type Operations = readonly StatementOperation[];

export function sumYearWeekdays(
  operations: Operations,
  categories: readonly Category[],
  year: string,
): number[] {
  const inYear = operations.filter((operation) => yearOf(operation.date) === year);
  const days = Array.from({ length: WEEK_LENGTH }, (_, day) => spentOnDay(inYear, categories, day));
  return days.map((total) => roundMoney(Math.max(0, total)));
}

function spentOnDay(operations: Operations, categories: readonly Category[], day: number): number {
  const onDay = operations.filter((o) => weekdayIndex(o.date) === day);
  return onDay.reduce((sum, o) => sum + spentAmount(o, categories), 0);
}
