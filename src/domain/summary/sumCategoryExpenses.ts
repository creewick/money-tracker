import type { Category } from '../categories/Category';
import { categoryOf } from '../categories/categoryOf';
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
  const expenseIds = new Set(categories.filter((c) => c.kind === 'expense').map((c) => c.id));
  const spent = operations.filter((o) => o.amount < 0 && monthOf(o.date) === month);
  const rows = [...spentByCategory(spent, categories)].filter(([id]) => expenseIds.has(id));
  return rows
    .map(([categoryId, amount]) => ({ categoryId, amount: roundMoney(amount) }))
    .sort((a, b) => b.amount - a.amount);
}

function spentByCategory(
  spent: readonly StatementOperation[],
  categories: readonly Category[],
): Map<string, number> {
  const totals = new Map<string, number>();
  for (const o of spent)
    totals.set(categoryOf(o, categories), (totals.get(categoryOf(o, categories)) ?? 0) - o.amount);
  return totals;
}
