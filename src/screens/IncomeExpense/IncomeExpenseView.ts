import type { MonthTotals } from '../../domain/summary/MonthTotals';

export type IncomeExpenseView = {
  totals: MonthTotals;
  projection: MonthTotals | null;
  today: string;
  current: boolean;
  usualDaily: number | null;
};
