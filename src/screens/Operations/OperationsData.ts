import type { CategoryKind } from '../../domain/categories/CategoryKind';
import type { OperationRecord } from '../../domain/search/OperationRecord';

export type OperationsData = {
  records: readonly OperationRecord[];
  kindOf: (categoryId: string) => CategoryKind;
  spentByDay: ReadonlyMap<string, number>;
  first: string;
  last: string;
  today: string;
};
