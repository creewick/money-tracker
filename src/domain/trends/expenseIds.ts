import type { Category } from '../categories/Category';
import { isShownInTrends } from '../categories/isShownInTrends';

export function expenseIds(categories: readonly Category[]): Set<string> {
  const shown = categories.filter((c) => c.kind === 'expense' && isShownInTrends(c));
  return new Set(shown.map((c) => c.id));
}
