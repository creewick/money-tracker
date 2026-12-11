import { DEFAULT_FOOD_SETTINGS } from '../domain/food/DEFAULT_FOOD_SETTINGS';
import type { FoodSettings } from '../domain/food/FoodSettings';
import { createValueStore } from './createValueStore';

export const foodSettingsState = createValueStore<FoodSettings>(DEFAULT_FOOD_SETTINGS);
