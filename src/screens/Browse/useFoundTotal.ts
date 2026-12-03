import type { OperationRecord } from '../../domain/search/OperationRecord';
import { searchTotal } from '../../domain/search/searchTotal';
import { useCategories } from '../../state/useCategories';
import { categoryLookup } from '../../ui/categoryLookup';

export function useFoundTotal(records: readonly OperationRecord[]): number {
  const categoryOf = categoryLookup(useCategories());
  return searchTotal(records, (id) => categoryOf(id).kind === 'internal');
}
