import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import type { Purchase } from './Purchase';
import type { TrendsFrame } from './TrendsFrame';

export type TrendSources = {
  purchases: readonly Purchase[];
  incomes: readonly Purchase[];
  expenses: readonly Purchase[];
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  frame: TrendsFrame;
  regular: ReadonlySet<string>;
};
