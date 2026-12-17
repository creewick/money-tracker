import { isShownInTrends } from '../categories/isShownInTrends';
import type { Category } from '../categories/Category';
import type { Purchase } from './Purchase';

export function hiddenDays(
  expenses: readonly Purchase[],
  categories: readonly Category[],
): Set<string> {
  const hidden = new Set(categories.filter((c) => !isShownInTrends(c)).map((c) => c.id));
  const spent = expenses.filter((p) => p.amount > 0 && hidden.has(p.categoryId));
  return new Set(spent.map((p) => p.record.operation.date));
}
