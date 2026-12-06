import { flowTotals } from './flowTotals';
import type { MonthBar } from './MonthBar';
import type { MonthData } from './MonthData';
import type { MonthKind } from './MonthKind';

const MIN_REST = 1;

export function monthBarOf(data: MonthData, kind: MonthKind): MonthBar {
  const income = flowTotals(data, 'income');
  const expense = flowTotals(data, 'expense');
  if (kind === 'income') return { value: income.fact, rest: income.rest };
  if (kind === 'expense') return { value: expense.fact, rest: expense.rest };
  const net = income.fact + income.rest - expense.fact - expense.rest;
  return income.rest + expense.rest >= MIN_REST ? { value: 0, rest: net } : { value: net, rest: 0 };
}
