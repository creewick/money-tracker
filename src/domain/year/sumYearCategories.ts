import type { Category } from '../categories/Category';
import { categoryOf } from '../categories/categoryOf';
import { receivedAmount } from '../categories/receivedAmount';
import { spentAmount } from '../categories/spentAmount';
import { yearOf } from '../dates/yearOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import type { CategoryAmount } from '../summary/CategoryAmount';
import type { YearFlow } from './YearFlow';

type Input = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  year: string;
  flow: YearFlow;
};

export function sumYearCategories(input: Input): CategoryAmount[] {
  return [...categoryTotals(input)]
    .map(([categoryId, amount]) => ({ categoryId, amount: roundMoney(amount) }))
    .filter((row) => row.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

function categoryTotals({ operations, categories, year, flow }: Input): Map<string, number> {
  const amountOf = flow === 'expense' ? spentAmount : receivedAmount;
  const totals = new Map<string, number>();
  for (const o of operations.filter((operation) => yearOf(operation.date) === year)) {
    const id = categoryOf(o, categories);
    totals.set(id, (totals.get(id) ?? 0) + amountOf(o, categories));
  }
  return totals;
}
