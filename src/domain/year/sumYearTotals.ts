import type { MonthTotals } from '../summary/MonthTotals';

export function sumYearTotals(months: readonly MonthTotals[]): MonthTotals {
  return {
    income: months.reduce((sum, month) => sum + month.income, 0),
    expenses: months.reduce((sum, month) => sum + month.expenses, 0),
  };
}
