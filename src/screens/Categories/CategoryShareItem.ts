import type { Category } from '../../domain/categories/Category';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';

export type CategoryShareItem = {
  row: CategoryAmount;
  category: Category;
  share: number;
  fill: number;
};
