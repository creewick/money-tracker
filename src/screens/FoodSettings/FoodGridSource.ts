import type { Category } from '../../domain/categories/Category';
import type { FoodSettings } from '../../domain/food/FoodSettings';

export type FoodGridSource = {
  side: 'home' | 'out';
  categories: readonly Category[];
  settings: FoodSettings;
};
