import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';

export type SpendingInput = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  today: string;
};
