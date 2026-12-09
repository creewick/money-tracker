import type { Category } from '../categories/Category';
import type { OperationRecord } from '../search/OperationRecord';

export type TrendsInput = {
  records: readonly OperationRecord[];
  categories: readonly Category[];
  regularKeys: ReadonlySet<string>;
  hiddenMerchants: ReadonlySet<string>;
  last: string | null;
};
