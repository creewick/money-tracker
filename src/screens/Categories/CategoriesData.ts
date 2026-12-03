import type { Category } from '../../domain/categories/Category';
import type { StatementOperation } from '../../domain/statement/StatementOperation';

export type CategoriesData = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  months: readonly string[];
  today: string;
};
