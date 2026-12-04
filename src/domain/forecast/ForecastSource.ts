import type { Category } from '../categories/Category';
import type { OperationRecord } from '../search/OperationRecord';

export type ForecastSource = {
  records: readonly OperationRecord[];
  categories: readonly Category[];
  accountIds: ReadonlySet<string>;
};
