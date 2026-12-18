import type { Category } from '../../domain/categories/Category';
import { findFoodScale } from './findFoodScale';
import type { FoodListProps } from './FoodListProps';
import type { FoodScaleData } from './FoodScaleData';

type RowProps = { scale: FoodScaleData; onOpen: (category: Category) => void };

export function useFoodRowProps({ list, base, onOpen }: FoodListProps): RowProps {
  return { scale: findFoodScale(list, base), onOpen };
}
