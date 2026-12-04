import type { Category } from '../categories/Category';
import type { FlowKind } from '../forecast/FlowKind';

export function planFlow(category: Pick<Category, 'kind'>): FlowKind {
  return category.kind === 'income' ? 'income' : 'expense';
}
