import { flowTotals } from './flowTotals';
import type { MonthData } from './MonthData';

export function tipSplit(data: MonthData): { income: number; expenses: number } {
  const income = flowTotals(data, 'income');
  const expense = flowTotals(data, 'expense');
  return { income: income.fact + income.rest, expenses: expense.fact + expense.rest };
}
