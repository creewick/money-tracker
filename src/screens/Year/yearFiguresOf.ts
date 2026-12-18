import { expensesChange } from '../../domain/year/expensesChange';
import { sumYearMonths } from '../../domain/year/sumYearMonths';
import { sumYearTotals } from '../../domain/year/sumYearTotals';
import type { YearData } from './YearData';
import type { YearFigures } from './YearFigures';
import { previousYear } from './previousYear';

export function yearFiguresOf({ operations, categories, year }: YearData): YearFigures {
  const months = sumYearMonths(operations, categories, year);
  const totals = sumYearTotals(months);
  const before = sumYearTotals(sumYearMonths(operations, categories, previousYear(year)));
  return { year, months, totals, change: expensesChange(totals.expenses, before.expenses) };
}
