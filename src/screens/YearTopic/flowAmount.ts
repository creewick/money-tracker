import type { MonthTotals } from '../../domain/summary/MonthTotals';
import type { YearFlow } from '../../domain/year/YearFlow';

export function flowAmount({ income, expenses }: MonthTotals, flow: YearFlow): number {
  return Math.max(0, flow === 'income' ? income : expenses);
}
