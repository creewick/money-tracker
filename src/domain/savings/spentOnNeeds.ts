import type { Category } from '../categories/Category';
import { spentByCategory } from '../categories/spentByCategory';
import { monthOf } from '../dates/monthOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';

export function spentOnNeeds(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  months: readonly string[],
): number {
  const inMonths = operations.filter((operation) => months.includes(monthOf(operation.date)));
  const required = new Set(categories.filter((c) => c.required).map((c) => c.id));
  const spent = [...spentByCategory(inMonths, categories)];
  return roundMoney(spent.reduce((sum, [id, a]) => (required.has(id) ? sum + a : sum), 0));
}
