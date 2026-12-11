import type { FoodSettings } from '../domain/food/FoodSettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveFoodSettings(
  store: KeyValueStore,
  settings: FoodSettings,
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.food, { v: VERSION, ...settings });
}
