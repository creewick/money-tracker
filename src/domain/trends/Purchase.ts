import type { OperationRecord } from '../search/OperationRecord';

export type Purchase = {
  record: OperationRecord;
  month: string;
  day: number;
  categoryId: string;
  amount: number;
};
