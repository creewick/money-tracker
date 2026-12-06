import type { CategoryForecast } from '../forecast/CategoryForecast';
import type { FlowKind } from '../forecast/FlowKind';
import type { MonthTotals } from './MonthTotals';

export function projectMonthTotals(forecast: CategoryForecast, current: MonthTotals): MonthTotals {
  return {
    income: Math.max(current.income, flowTotal(forecast, 'income')),
    expenses: Math.max(current.expenses, flowTotal(forecast, 'expense')),
  };
}

function flowTotal({ lists }: CategoryForecast, kind: FlowKind): number {
  return lists.find((list) => list.kind === kind)?.total ?? 0;
}
