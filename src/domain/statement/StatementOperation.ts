import type { OperationType } from './OperationType';

export type StatementOperation = {
  key: string;
  date: string;
  amount: number;
  type: OperationType;
  merchant: string;
  note: string;
  category?: string;
  userNote?: string;
};
