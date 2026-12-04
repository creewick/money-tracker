import type { StatementOperation } from '../statement/StatementOperation';
import type { Category } from './Category';
import { categoryOf } from './categoryOf';
import { spentAmount } from './spentAmount';

type Operations = readonly StatementOperation[];
type Categories = readonly Category[];
type Spent = Map<string, number>;

export function spentByCategory(operations: Operations, categories: Categories): Spent {
  const totals = new Map<string, number>();
  for (const o of operations) {
    const id = categoryOf(o, categories);
    totals.set(id, (totals.get(id) ?? 0) + spentAmount(o, categories));
  }
  return new Map([...totals].filter(([, spent]) => spent > 0));
}
