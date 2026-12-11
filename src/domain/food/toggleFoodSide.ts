import { assignFoodSide } from './assignFoodSide';
import { foodSideOfCategory } from './foodSideOfCategory';
import type { FoodSettings } from './FoodSettings';
import type { FoodSide } from './FoodSide';

type Toggle = { categoryId: string; side: Exclude<FoodSide, 'none'> };

export function toggleFoodSide(settings: FoodSettings, { categoryId, side }: Toggle): FoodSettings {
  const next = foodSideOfCategory(settings, categoryId) === side ? 'none' : side;
  return assignFoodSide(settings, { categoryId, side: next });
}
