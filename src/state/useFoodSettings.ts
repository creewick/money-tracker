import type { FoodSettings } from '../domain/food/FoodSettings';
import { foodSettingsState } from './foodSettingsState';
import { useValueStore } from './useValueStore';

export function useFoodSettings(): FoodSettings {
  return useValueStore(foodSettingsState);
}
