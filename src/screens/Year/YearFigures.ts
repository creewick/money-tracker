import type { MonthTotals } from '../../domain/summary/MonthTotals';

export type YearFigures = {
  year: string;
  months: readonly MonthTotals[];
  totals: MonthTotals;
  change: number | null;
};
