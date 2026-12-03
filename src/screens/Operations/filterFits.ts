import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { matchesOperationFilter } from '../../domain/periods/matchesOperationFilter';
import type { OperationFilter } from '../../domain/periods/OperationFilter';
import type { OperationRecord } from '../../domain/search/OperationRecord';

type KindOf = (categoryId: string) => CategoryKind;

export function filterFits(
  filter: OperationFilter,
  kindOf: KindOf,
): (record: OperationRecord) => boolean {
  return ({ categoryId }) => matchesOperationFilter(filter, kindOf(categoryId), categoryId);
}
