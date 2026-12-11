import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import type { FoodSettings } from './FoodSettings';

export type FoodSource = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  settings: FoodSettings;
};
