import type { FoodSettings } from './FoodSettings';
import type { FoodSide } from './FoodSide';

export function foodSideOfCategory(settings: FoodSettings, categoryId: string): FoodSide {
  if (settings.home.includes(categoryId)) return 'home';
  return settings.out.includes(categoryId) ? 'out' : 'none';
}
