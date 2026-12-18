import { categoryShift } from '../../../domain/overview/categoryShift';
import type { PeriodFacts } from '../../../domain/overview/PeriodFacts';
import type { Category } from '../../../domain/categories/Category';
import type { Period } from '../../../domain/period/Period';
import { periodAgo } from '../../../domain/period/periodAgo';
import { previousPeriod } from '../../../domain/period/previousPeriod';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { periodExpenseRows } from './periodExpenseRows';
import { periodShiftOf } from './periodShiftOf';
import { periodTotals } from './periodTotals';

type Source = { operations: readonly StatementOperation[]; categories: readonly Category[] };
type Comparison = Pick<PeriodFacts, 'previous' | 'shift'>;

export function comparisonOf(
  source: Source,
  period: Period,
  rows: readonly CategoryAmount[],
): Comparison {
  const before = previousPeriod(period);
  const shift = categoryShift(rows, periodExpenseRows(source, before));
  const previous = { totals: periodTotals(source, before), label: periodAgo(period) };
  return { previous, shift: periodShiftOf(shift, source.categories) };
}
