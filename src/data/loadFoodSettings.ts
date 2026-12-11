import { DEFAULT_FOOD_SETTINGS } from '../domain/food/DEFAULT_FOOD_SETTINGS';
import type { FoodSettings } from '../domain/food/FoodSettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedFoodSchema } from '../storage/schemas/storedFoodSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadFoodSettings(store: KeyValueStore): Promise<FoodSettings> {
  const stored = await readJson(store, STORAGE_KEYS.food, storedFoodSchema);
  return stored === null ? DEFAULT_FOOD_SETTINGS : { home: stored.home, out: stored.out };
}
