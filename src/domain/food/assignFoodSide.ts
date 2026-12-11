import type { FoodSettings } from './FoodSettings';
import type { FoodSide } from './FoodSide';

type Assignment = { categoryId: string; side: FoodSide };

export function assignFoodSide(
  settings: FoodSettings,
  { categoryId, side }: Assignment,
): FoodSettings {
  const without = (ids: readonly string[]): string[] => ids.filter((id) => id !== categoryId);
  const put = (key: 'home' | 'out'): string[] =>
    side === key ? [...without(settings[key]), categoryId] : without(settings[key]);
  return { home: put('home'), out: put('out') };
}
