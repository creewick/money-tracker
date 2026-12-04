import type { Category } from '../categories/Category';
import { spentByCategory } from '../categories/spentByCategory';
import { monthOf } from '../dates/monthOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import type { CategoryAmount } from './CategoryAmount';

type Input = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  month: string;
};

export function sumCategoryExpenses({ operations, categories, month }: Input): CategoryAmount[] {
  const inMonth = operations.filter((o) => monthOf(o.date) === month);
  return [...spentByCategory(inMonth, categories)]
    .map(([categoryId, amount]) => ({ categoryId, amount: roundMoney(amount) }))
    .filter((row) => row.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}
