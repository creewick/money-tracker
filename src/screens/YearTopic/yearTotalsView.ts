import type { IncomeExpenseView } from '../IncomeExpense/IncomeExpenseView';
import type { YearFigures } from '../Year/YearFigures';

export function yearTotalsView({ totals }: YearFigures, today: string): IncomeExpenseView {
  return { totals, projection: null, today, current: false, usualDaily: null };
}
