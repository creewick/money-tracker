import type { StatementOperation } from '../statement/StatementOperation';

export type OperationRecord = {
  operation: StatementOperation;
  accountId: string;
  categoryId: string;
  merchantKey: string;
};
