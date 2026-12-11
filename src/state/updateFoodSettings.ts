import { storage } from '../app/storage';
import { saveFoodSettings } from '../data/saveFoodSettings';
import type { FoodSettings } from '../domain/food/FoodSettings';
import { foodSaveQueue } from './foodSaveQueue';
import { foodSettingsState } from './foodSettingsState';

export function updateFoodSettings(next: FoodSettings): void {
  foodSettingsState.set(next);
  foodSaveQueue.push(() => saveFoodSettings(storage, next));
}
