import type { Category } from '../../../domain/categories/Category';
import type { Period } from '../../../domain/period/Period';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { sumMonthTotals } from '../../../domain/summary/sumMonthTotals';
import { sumYearTotals } from '../../../domain/year/sumYearTotals';
import { yearMonths } from '../../../domain/year/yearMonths';

type Source = { operations: readonly StatementOperation[]; categories: readonly Category[] };

export function periodTotals({ operations, categories }: Source, period: Period): MonthTotals {
  if (period.kind === 'month') return sumMonthTotals(operations, categories, period.id);
  return sumYearTotals(yearMonths(period.id).map((m) => sumMonthTotals(operations, categories, m)));
}
