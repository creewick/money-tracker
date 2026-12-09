import type { Category } from '../categories/Category';
import { isTrended } from '../categories/isTrended';

export function expenseIds(categories: readonly Category[]): Set<string> {
  const shown = categories.filter((c) => c.kind === 'expense' && isTrended(c));
  return new Set(shown.map((c) => c.id));
}
