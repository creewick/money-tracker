import type { CategoryKind } from '../categories/CategoryKind';
import type { OperationFilter } from './OperationFilter';
import { UNSORTED_CATEGORY_IDS } from './UNSORTED_CATEGORY_IDS';

export function matchesOperationFilter(
  filter: OperationFilter,
  kind: CategoryKind,
  categoryId: string,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'unsorted') return UNSORTED_CATEGORY_IDS.has(categoryId);
  return kind === filter;
}
