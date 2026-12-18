import type { Category } from '../../domain/categories/Category';
import type { FoodListData } from './FoodListData';

export type FoodListProps = {
  list: FoodListData;
  base: number;
  categories: readonly Category[];
  onOpen: (category: Category) => void;
};
